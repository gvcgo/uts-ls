export enum MTROtaSoftwareUpdateRequestorOTAUpdateState{
    unknown,
    idle,
    querying,
    delayedOnQuery,
    downloading,
    applying,
    delayedOnApply,
    rollingBack,
    delayedOnUserConsent,
}