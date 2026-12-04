import * as UIKit from 'UIKit';
import * as PhotosUI from 'PhotosUI';
import * as Photos from 'Photos';
import * as Swift from 'Swift';

export interface PHContentEditingController<PHContentEditingController> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    canHandle<PHContentEditingController>(param1: Photos.PHAdjustmentData): Swift.Bool;
    /**
     * @paramLabel with
     * @paramLabel placeholderImage
     */
    startContentEditing<PHContentEditingController>(_with: Photos.PHContentEditingInput, placeholderImage: UIKit.UIImage): void;
    /**
     * @paramLabel completionHandler
     */
    finishContentEditing<PHContentEditingController>(completionHandler: (param0: (Photos.PHContentEditingOutput))=> void): void;
    finishContentEditing<PHContentEditingController>(): Photos.PHContentEditingOutput;
    cancelContentEditing<PHContentEditingController>(): void;
    shouldShowCancelConfirmation: Swift.Bool
}