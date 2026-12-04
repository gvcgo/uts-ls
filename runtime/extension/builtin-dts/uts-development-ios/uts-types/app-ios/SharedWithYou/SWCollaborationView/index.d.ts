import * as ObjectiveC from 'ObjectiveC';
import * as SwiftUI from 'SwiftUI';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SharedWithYou from 'SharedWithYou';
import * as UIKit from 'UIKit';

export class SWCollaborationView extends UIKit.UIView{
    cloudSharingDelegate: UIKit.UICloudSharingControllerDelegate
    /**
     * @paramLabel _
     */
    setContent(param1: UIKit.UIView): void;
    /**
     * @paramLabel itemProvider
     */
    constructor(itemProvider: Foundation.NSItemProvider);
    activeParticipantCount: Swift.Int
    delegate: SharedWithYou.SWCollaborationViewDelegate
    headerTitle: Swift.String
    headerSubtitle: Swift.String
    headerImage: UIKit.UIImage
    cloudSharingControllerDelegate: UIKit.UICloudSharingControllerDelegate
    /**
     * @paramLabel _
     */
    dismissPopover(param1: (param0: void)=> void): void;
    dismissPopover(): void;
    manageButtonTitle: Swift.String
    /**
     * @paramLabel _
     */
    setShowManageButton(param1: Swift.Bool): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * @paramLabel _
     */
    setDetailViewListContent<ListContent>(param1: ListContent): void;
    /**
     * @paramLabel _
     */
    setDetailViewListContent<ListContent>(param1: (param0: void)=> ListContent): void;
}