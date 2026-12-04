import * as ObjectiveC from 'ObjectiveC';
import * as SharedWithYouCore from 'SharedWithYouCore';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SharedWithYou from 'SharedWithYou';

export class SWHighlightCenter extends ObjectiveC.NSObject{
    delegate: SharedWithYou.SWHighlightCenterDelegate
    highlights: SharedWithYou.SWHighlight[]
    static highlightCollectionTitle: Swift.String
    static isSystemCollaborationSupportAvailable: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel completionHandler
     */
    getHighlightFor(param1: Foundation.URL, completionHandler: (param0: [SharedWithYou.SWHighlight, Error])=> void): void;
    /**
     * @paramLabel for
     */
    highlight(_for: Foundation.URL): SharedWithYou.SWHighlight;
    /**
     * @paramLabel forIdentifier
     */
    collaborationHighlight(forIdentifier: SharedWithYouCore.SWCollaborationIdentifier): SharedWithYou.SWCollaborationHighlight;
    /**
     * @paramLabel for
     * @paramLabel completionHandler
     */
    getCollaborationHighlight(_for: Foundation.URL, completionHandler: (param0: [SharedWithYou.SWCollaborationHighlight, Error])=> void): void;
    /**
     * @paramLabel for
     */
    collaborationHighlight(_for: Foundation.URL): SharedWithYou.SWCollaborationHighlight;
    /**
     * @paramLabel for
     */
    postNotice(_for: SharedWithYou.SWHighlightEvent): void;
    /**
     * @paramLabel for
     */
    clearNotices(_for: SharedWithYou.SWCollaborationHighlight): void;
    /**
     * @paramLabel for
     * @paramLabel using
     * @paramLabel completionHandler
     */
    getSignedIdentityProof(_for: SharedWithYou.SWCollaborationHighlight, using: Foundation.Data, completionHandler: (param0: [SharedWithYouCore.SWPerson.SignedIdentityProof, Error])=> void): void;
    /**
     * @paramLabel for
     * @paramLabel using
     */
    signedIdentityProof(_for: SharedWithYou.SWCollaborationHighlight, using: Foundation.Data): SharedWithYouCore.SWPerson.SignedIdentityProof;
    constructor();
    /**
     * @paramLabel forIdentifier
     */
    collaborationHighlight(forIdentifier: Swift.String): SharedWithYou.SWCollaborationHighlight;
}