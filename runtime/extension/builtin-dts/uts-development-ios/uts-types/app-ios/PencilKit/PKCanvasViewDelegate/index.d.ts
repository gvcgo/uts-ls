import * as PencilKit from 'PencilKit';

/**
 * Methods for monitoring drawing related changes in a canvas view.
 */
export interface PKCanvasViewDelegate<PKCanvasViewDelegate> extends UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Tells the delegate that the contents of the current drawing changed.
     * @paramLabel _
     */
    canvasViewDrawingDidChange<PKCanvasViewDelegate>(param1: PencilKit.PKCanvasView): void;
    /**
     * Tells the delegate that the previously drawn content is ready to display. 
     * @paramLabel _
     */
    canvasViewDidFinishRendering<PKCanvasViewDelegate>(param1: PencilKit.PKCanvasView): void;
    /**
     * Tells the delegate that the user started a new drawing sequence with the currently selected tool.
     * @paramLabel _
     */
    canvasViewDidBeginUsingTool<PKCanvasViewDelegate>(param1: PencilKit.PKCanvasView): void;
    /**
     * Tells the delegate that the user ended a drawing sequence with the tool they were using.
     * @paramLabel _
     */
    canvasViewDidEndUsingTool<PKCanvasViewDelegate>(param1: PencilKit.PKCanvasView): void;
}