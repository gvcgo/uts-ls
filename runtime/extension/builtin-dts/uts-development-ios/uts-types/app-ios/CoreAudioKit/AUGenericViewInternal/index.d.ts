import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as AudioToolbox from 'AudioToolbox';

export class AUGenericViewInternal extends UIKit.UIView{
    auAudioUnit: AudioToolbox.AUAudioUnit
    owningController: UIKit.UIViewController
    paramObserverToken: Swift.UnsafeMutableRawPointer
    showSingleClumpIndex: Swift.Int
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel _
     */
    traitCollectionDidChange(param1: UIKit.UITraitCollection): void;
    removeFromSuperview(): void;
    removeScheduledUpdatesTimer(): void;
    /**
     * @paramLabel _
     * @paramLabel willDisplaySupplementaryView
     * @paramLabel forElementKind
     * @paramLabel at
     */
    collectionView(param1: UIKit.UICollectionView, willDisplaySupplementaryView: UIKit.UICollectionReusableView, forElementKind: Swift.String, at: Foundation.IndexPath): void;
    /**
     * @paramLabel _
     * @paramLabel willDisplay
     * @paramLabel forItemAt
     */
    collectionView(param1: UIKit.UICollectionView, willDisplay: UIKit.UICollectionViewCell, forItemAt: Foundation.IndexPath): void;
}