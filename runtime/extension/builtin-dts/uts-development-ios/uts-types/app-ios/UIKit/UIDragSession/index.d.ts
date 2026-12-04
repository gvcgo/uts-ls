/**
 * The interface for configuring a drag session.
 */
export interface UIDragSession<UIDragSession> extends UIDragDropSession, NSObjectProtocol{
    /**
     * The optional custom data that you attach to a drag session, visible only to the app in which the drag activity begins.
     */
    localContext: any
}