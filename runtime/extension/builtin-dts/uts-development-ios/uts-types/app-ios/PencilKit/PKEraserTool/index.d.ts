export * from "./EraserType"

import * as Swift from 'Swift';
import * as PencilKit from 'PencilKit';

/**
 * A tool for erasing previously drawn content in a canvas view.
 */
export class PKEraserTool{
    /**
     * Creates an eraser tool object that removes objects wholly or partially from a canvas view.
     * @paramLabel _
     */
    constructor(param1: PencilKit.PKEraserTool.EraserType);
    /**
     * The behavior adopted by the eraser when deleting content.
     */
    eraserType: PencilKit.PKEraserTool.EraserType
}