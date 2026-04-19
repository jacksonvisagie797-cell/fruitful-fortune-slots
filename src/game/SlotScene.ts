import Phaser from 'phaser';

export interface SlotResult {
  grid: number[][];
  wins: { symbol: number; positions: { r: number; c: number }[] }[];
  isScatter: boolean;
}

export class SlotScene extends Phaser.Scene {
  private symbols: Phaser.GameObjects.Container[][] = [];
  private readonly ROWS = 5;
  private readonly COLS = 6;
  private readonly SYMBOL_SIZE = 100;
  private isSpinning = false;
  private currentBet = 2;
  private balance = 100;

  constructor() {
    super('SlotScene');
  }

  preload() {
    // We'll use graphics/text for symbols in this demo
  }

  create() {
    const { width, height } = this.scale;
    const gridWidth = this.COLS * this.SYMBOL_SIZE;
    const gridHeight = this.ROWS * this.SYMBOL_SIZE;
    const startX = (width - gridWidth) / 2 + this.SYMBOL_SIZE / 2;
    const startY = (height - gridHeight) / 2 + this.SYMBOL_SIZE / 2;

    this.createGrid(startX, startY);
    
    // Listen for events from React
    this.game.events.on('spin-request', () => this.handleSpin());
    this.game.events.on('update-bet', (bet: number) => { this.currentBet = bet; });
  }

  private createGrid(startX: number, startY: number) {
    for (let c = 0; c < this.COLS; c++) {
      this.symbols[c] = [];
      for (let r = 0; r < this.ROWS; r++) {
        const symbol = this.createSymbol(startX + c * this.SYMBOL_SIZE, startY + r * this.SYMBOL_SIZE, Math.floor(Math.random() * 7));
        this.symbols[c][r] = symbol;
      }
    }
  }

  private createSymbol(x: number, y: number, type: number) {
    const container = this.add.container(x, y);
    
    const colors = [0xff5555, 0x55ff55, 0x5555ff, 0xffff55, 0xff55ff, 0x55ffff, 0xffffff];
    const rect = this.add.rectangle(0, 0, 80, 80, colors[type], 1).setStrokeStyle(2, 0x000000);
    const text = this.add.text(0, 0, type.toString(), { fontSize: '32px', color: '#000' }).setOrigin(0.5);
    
    container.add([rect, text]);
    container.setData('type', type);
    return container;
  }

  async handleSpin() {
    if (this.isSpinning) return;
    this.isSpinning = true;
    this.game.events.emit('spin-started');

    // 1. Initial "Crush" or drop animation for old symbols
    const dropTweens: Promise<void>[] = [];
    
    // Simulate reel spin by moving symbols down and replacing them
    for (let c = 0; c < this.COLS; c++) {
      for (let r = 0; r < this.ROWS; r++) {
        dropTweens.push(new Promise(resolve => {
          this.tweens.add({
            targets: this.symbols[c][r],
            y: '+=1000',
            duration: 500 + c * 100,
            ease: 'Back.in',
            onComplete: () => resolve()
          });
        }));
      }
    }

    await Promise.all(dropTweens);

    // 2. Generate Result
    const result = this.generateRandomResult();
    
    // 3. Drop New Symbols
    const landTweens: Promise<void>[] = [];
    for (let c = 0; c < this.COLS; c++) {
      for (let r = 0; r < this.ROWS; r++) {
        const symbolObj = this.symbols[c][r];
        const targetY = symbolObj.y - 1000;
        symbolObj.y = -500 - (this.ROWS - r) * 100;
        
        // Update symbol visuals based on result
        const type = result.grid[c][r];
        const rect = symbolObj.list[0] as Phaser.GameObjects.Rectangle;
        const text = symbolObj.list[1] as Phaser.GameObjects.Text;
        const colors = [0xff5555, 0x55ff55, 0x5555ff, 0xffff55, 0xff55ff, 0x55ffff, 0xffffff];
        rect.setFillStyle(colors[type]);
        text.setText(type.toString());
        symbolObj.setData('type', type);

        landTweens.push(new Promise(resolve => {
          this.tweens.add({
            targets: symbolObj,
            y: targetY,
            duration: 600 + c * 100,
            ease: 'Bounce.out',
            delay: c * 50,
            onComplete: () => resolve()
          });
        }));
      }
    }

    await Promise.all(landTweens);

    // 4. Check for Wins and Animate "Crush"
    if (result.wins.length > 0) {
      await this.animateWins(result.wins);
    }

    this.isSpinning = false;
    this.game.events.emit('spin-finished', result);
  }

  private async animateWins(wins: { symbol: number; positions: { r: number; c: number }[] }[]) {
    const crushTweens: Promise<void>[] = [];
    
    wins.forEach(win => {
      win.positions.forEach(pos => {
        const symbol = this.symbols[pos.c][pos.r];
        crushTweens.push(new Promise(resolve => {
          this.tweens.add({
            targets: symbol,
            scale: 0,
            alpha: 0,
            angle: 180,
            duration: 400,
            onComplete: () => {
              // Reset for next spin
              symbol.setScale(1).setAlpha(1).setAngle(0);
              resolve();
            }
          });
        }));
      });
    });

    await Promise.all(crushTweens);
    this.game.events.emit('win-animation-complete');
  }

  private generateRandomResult(): SlotResult {
    const grid: number[][] = [];
    const counts: Record<number, { r: number; c: number }[]> = {};
    
    for (let c = 0; c < this.COLS; c++) {
      grid[c] = [];
      for (let r = 0; r < this.ROWS; r++) {
        const type = Math.floor(Math.random() * 7);
        grid[c][r] = type;
        if (!counts[type]) counts[type] = [];
        counts[type].push({ r, c });
      }
    }

    const wins = Object.entries(counts)
      .filter(([_, pos]) => pos.length >= 6)
      .map(([type, pos]) => ({ symbol: parseInt(type), positions: pos }));

    return { grid, wins, isScatter: false };
  }
}