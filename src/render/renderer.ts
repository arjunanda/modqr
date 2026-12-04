import type { QRMatrix } from '../core/matrix.js';
import { getAlignmentPatternPositions } from '../core/version.js';
import type { FinderStyle, CustomFinderStyles } from './types.js';
import { getFinderRenderer, getFinderPosition } from '../style/finders/index.js';

/**
 * Common options for all style renderers
 */
export interface StyleOptions {
  size: number;
  margin: number;
  foreground: string;
  background: string;
  finderStyle?: FinderStyle;
  finderColor?: string;
  customFinderStyles?: CustomFinderStyles;
  ctx?: CanvasRenderingContext2D;
  [key: string]: any; // For style-specific options
}

/**
 * Interface for style-specific rendering logic
 */
export interface QRStyleRenderer {
  /**
   * When true, modules that belong to an alignment pattern are drawn as solid
   * squares. Decorative shapes tend to break the 5x5 alignment pattern that
   * scanners rely on for versions 2 and above.
   */
  preserveAlignmentPatterns?: boolean;
  setup?(options: StyleOptions): void;
  drawBackground?(options: StyleOptions): string;
  drawModule(
    x: number,
    y: number,
    row: number,
    col: number,
    size: number,
    matrix: QRMatrix,
    options: StyleOptions
  ): string;
  drawCanvas?(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    row: number,
    col: number,
    size: number,
    matrix: QRMatrix,
    options: StyleOptions
  ): void;
  finalize?(): string;
}

/**
 * Check if a module is part of a finder pattern
 */
export function isFinderPattern(row: number, col: number, size: number): boolean {
  // Top-left finder
  if (row < 7 && col < 7) return true;
  // Top-right finder
  if (row < 7 && col >= size - 7) return true;
  // Bottom-left finder
  if (row >= size - 7 && col < 7) return true;
  return false;
}

/**
 * Check if a module is part of a timing pattern
 */
export function isTimingPattern(row: number, col: number, size: number): boolean {
  if (row === 6 && col >= 8 && col < size - 8) return true;
  if (col === 6 && row >= 8 && row < size - 8) return true;
  return false;
}

/**
 * Base Renderer that handles the matrix loop and finder pattern protection
 */
export class BaseRenderer {
  constructor(protected style: QRStyleRenderer) {}

  render(matrix: QRMatrix, options: StyleOptions): string {
    const matrixSize = matrix.length;
    const moduleSize = options.size / (matrixSize + options.margin * 2);
    
    let output = '';
    const renderedFinders = new Set<'topLeft' | 'topRight' | 'bottomLeft'>();
    const alignmentCenters = this.style.preserveAlignmentPatterns
      ? getAlignmentPatternPositions(Math.round((matrixSize - 17) / 4))
      : [];
    
    if (this.style.setup) {
      this.style.setup(options);
    }
    
    if (this.style.drawBackground) {
      output += this.style.drawBackground(options);
    }
    
    for (let row = 0; row < matrixSize; row++) {
      for (let col = 0; col < matrixSize; col++) {
        const finderPos = getFinderPosition(row, col, matrixSize);
        
        if (finderPos) {
          if (!renderedFinders.has(finderPos)) {
            const finderRow = finderPos === 'bottomLeft' ? matrixSize - 7 : 0;
            const finderCol = finderPos === 'topRight' ? matrixSize - 7 : 0;
            
            const fx = (finderCol + options.margin) * moduleSize;
            const fy = (finderRow + options.margin) * moduleSize;
            
            // Resolve style and color for this finder
            let styleName: FinderStyle = 'square';
            let color = options.finderColor || options.foreground;

            const customConfig = options.customFinderStyles?.[finderPos];
            
            if (customConfig) {
              if (typeof customConfig === 'string') {
                styleName = customConfig;
              } else {
                styleName = customConfig.style;
                if (customConfig.color) {
                  color = customConfig.color;
                }
              }
            } else if (options.finderStyle) {
              styleName = options.finderStyle;
            }

            const finderRenderer = getFinderRenderer(styleName);
            output += finderRenderer.render({ x: fx, y: fy, moduleSize, color, ctx: options.ctx });
            renderedFinders.add(finderPos);
          }
          continue;
        }

        if (matrix[row][col]) {
          const x = (col + options.margin) * moduleSize;
          const y = (row + options.margin) * moduleSize;
          const inAlignmentPattern = alignmentCenters.some(
            ([centerRow, centerCol]) =>
              Math.abs(row - centerRow) <= 2 && Math.abs(col - centerCol) <= 2
          );

          if (inAlignmentPattern) {
            if (options.ctx) {
              options.ctx.fillStyle = options.foreground;
              options.ctx.fillRect(x, y, moduleSize, moduleSize);
            } else {
              output += `<rect x="${x}" y="${y}" width="${moduleSize}" height="${moduleSize}" fill="${options.foreground}"/>`;
            }
            continue;
          }
          
          if (options.ctx && this.style.drawCanvas) {
            this.style.drawCanvas(options.ctx, x, y, row, col, moduleSize, matrix, options);
          } else {
            output += this.style.drawModule(x, y, row, col, moduleSize, matrix, options);
          }
        }
      }
    }
    
    if (this.style.finalize) {
      output += this.style.finalize();
    }
    
    return output;
  }
}
