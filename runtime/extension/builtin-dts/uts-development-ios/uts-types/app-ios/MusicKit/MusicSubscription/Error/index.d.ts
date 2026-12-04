export namespace MusicSubscription{
    /**
     * An error that MusicKit can throw upon requesting the
 
current music subscription of the user.
     */
    export enum Error{
        unknown,
        permissionDenied,
        privacyAcknowledgementRequired,
    }
}