export namespace MusicAuthorization{
    /**
     * A value that indicates the authorization status the user sets
 
for the current app to access their Apple Music data.
     */
    export enum Status{
        notDetermined,
        denied,
        restricted,
        authorized,
    }
}