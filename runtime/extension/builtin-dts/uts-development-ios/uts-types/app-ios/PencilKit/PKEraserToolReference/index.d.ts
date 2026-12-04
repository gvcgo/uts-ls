import * as ObjectiveC from 'ObjectiveC';
import * as PencilKit from 'PencilKit';

/**
 * A tool for erasing previously drawn content in a canvas view.
 */
export class PKEraserToolReference extends PencilKit.__PKTool{
    /**
     * The behavior adopted by the eraser when deleting content.
     */
    eraserType: PencilKit.__PKEraserType
    /**
     * Creates an eraser tool object that removes objects wholly or partially from a canvas view.
     * @paramLabel eraserType
     */
    constructor(eraserType: PencilKit.__PKEraserType);
}