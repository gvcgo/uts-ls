import * as CoreMedia from 'CoreMedia';

/**
 * A protocol for objects that can carry attachments.
 */
export interface CMAttachmentBearerProtocol{
    /**
     * All attachments for this object.
     */
    attachments: CoreMedia.CMAttachmentBearerAttachments
    /**
     * @paramLabel to
     */
    propagateAttachments<CMAttachmentBearerProtocol, T>(to: T): void;
}