import * as PassKit from 'PassKit';

export interface PKPaymentInformationRequestHandling<PKPaymentInformationRequestHandling>{
    /**
     * @paramLabel _
     * @paramLabel completion
     */
    handleInformationRequest<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventMetadataRequest, completion: (param0: (PassKit.PKBarcodeEventMetadataResponse))=> void): void;
    /**
     * @paramLabel _
     */
    handleInformationRequest<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventMetadataRequest): PassKit.PKBarcodeEventMetadataResponse;
    /**
     * @paramLabel _
     * @paramLabel completion
     */
    handle<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventSignatureRequest, completion: (param0: (PassKit.PKBarcodeEventSignatureResponse))=> void): void;
    /**
     * @paramLabel _
     */
    handle<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventSignatureRequest): PassKit.PKBarcodeEventSignatureResponse;
    /**
     * @paramLabel _
     * @paramLabel completion
     */
    handle<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventConfigurationRequest, completion: (param0: void)=> void): void;
    /**
     * @paramLabel _
     */
    handle<PKPaymentInformationRequestHandling>(param1: PassKit.PKBarcodeEventConfigurationRequest): void;
}