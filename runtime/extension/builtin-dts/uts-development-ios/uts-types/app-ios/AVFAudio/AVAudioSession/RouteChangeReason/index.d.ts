export namespace AVAudioSession{
    /**
     * Constants that indicate the reason for an audio route change.
     */
    export enum RouteChangeReason{
        unknown,
        newDeviceAvailable,
        oldDeviceUnavailable,
        categoryChange,
        override,
        wakeFromSleep,
        noSuitableRouteForCategory,
        routeConfigurationChange,
    }
}