export namespace NFCVASResponse{
    export enum ErrorCode{
        success,
        dataNotFound,
        dataNotActivated,
        wrongParameters,
        wrongLCField,
        userIntervention,
        incorrectData,
        unsupportedApplicationVersion,
    }
}