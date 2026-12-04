import * as Swift from 'Swift';
import * as CoreNFC from 'CoreNFC';
import * as Foundation from 'Foundation';

/**
 * An interface for interacting with a FeliCa™ tag.
 */
export interface NFCFeliCaTag<NFCFeliCaTag> extends NFCNDEFTag, NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    /**
     * The system code most recently selected by the reader session during a polling sequence.
     */
    currentSystemCode: Foundation.Data
    /**
     * The manufacturer identifier for the system currently selected by the reader session.
     */
    currentIDm: Foundation.Data
    /**
     * Sends the Polling command as defined by FeliCa card specification to the tag.
     * @paramLabel systemCode
     * @paramLabel requestCode
     * @paramLabel timeSlot
     * @paramLabel completionHandler
     */
    polling<NFCFeliCaTag>(systemCode: Foundation.Data, requestCode: CoreNFC.NFCFeliCaPollingRequestCode, timeSlot: CoreNFC.NFCFeliCaPollingTimeSlot, completionHandler: (param0: [Foundation.Data, Foundation.Data, Error])=> void): void;
    /**
     * Sends the Polling command as defined by FeliCa card specification to the tag.
     * @paramLabel systemCode
     * @paramLabel requestCode
     * @paramLabel timeSlot
     */
    polling<NFCFeliCaTag>(systemCode: Foundation.Data, requestCode: CoreNFC.NFCFeliCaPollingRequestCode, timeSlot: CoreNFC.NFCFeliCaPollingTimeSlot): [Foundation.Data, Foundation.Data];
    /**
     * Sends the Request Service command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     * @paramLabel completionHandler
     */
    requestService<NFCFeliCaTag>(nodeCodeList: Foundation.Data[], completionHandler: (param0: [Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Request Service command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     */
    requestService<NFCFeliCaTag>(nodeCodeList: Foundation.Data[]): Foundation.Data[];
    /**
     * Sends the Request Response command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel completionHandler
     */
    requestResponse<NFCFeliCaTag>(completionHandler: (param0: [Swift.Int, Error])=> void): void;
    /**
     * Sends the Request Response command, as defined by the FeliCa card specification, to the tag.
     */
    requestResponse<NFCFeliCaTag>(): Swift.Int;
    /**
     * Sends the Read Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     * @paramLabel completionHandler
     */
    readWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[], completionHandler: (param0: [Swift.Int, Swift.Int, Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Read Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     */
    readWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[]): [Swift.Int, Swift.Int, Foundation.Data[]];
    /**
     * Sends the Write Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     * @paramLabel blockData
     * @paramLabel completionHandler
     */
    writeWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[], blockData: Foundation.Data[], completionHandler: (param0: [Swift.Int, Swift.Int, Error])=> void): void;
    /**
     * Sends the Write Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     * @paramLabel blockData
     */
    writeWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[], blockData: Foundation.Data[]): [Swift.Int, Swift.Int];
    /**
     * Sends the Request System Code command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel completionHandler
     */
    requestSystemCode<NFCFeliCaTag>(completionHandler: (param0: [Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Request System Code command, as defined by the FeliCa card specification, to the tag.
     */
    requestSystemCode<NFCFeliCaTag>(): Foundation.Data[];
    /**
     * Sends the Request Service V2 command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     * @paramLabel completionHandler
     */
    requestServiceV2<NFCFeliCaTag>(nodeCodeList: Foundation.Data[], completionHandler: (param0: [Swift.Int, Swift.Int, CoreNFC.NFCFeliCaEncryptionId, Foundation.Data[], Foundation.Data[], Error])=> void): void;
    /**
     * Sends the Request Service V2 command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     */
    requestServiceV2<NFCFeliCaTag>(nodeCodeList: Foundation.Data[]): [Swift.Int, Swift.Int, CoreNFC.NFCFeliCaEncryptionId, Foundation.Data[], Foundation.Data[]];
    /**
     * Sends the Request Specification Version command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel completionHandler
     */
    requestSpecificationVersion<NFCFeliCaTag>(completionHandler: (param0: [Swift.Int, Swift.Int, Foundation.Data, Foundation.Data, Error])=> void): void;
    /**
     * Sends the Request Specification Version command, as defined by the FeliCa card specification, to the tag.
     */
    requestSpecificationVersion<NFCFeliCaTag>(): [Swift.Int, Swift.Int, Foundation.Data, Foundation.Data];
    /**
     * Sends the Reset Mode command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel completionHandler
     */
    resetMode<NFCFeliCaTag>(completionHandler: (param0: [Swift.Int, Swift.Int, Error])=> void): void;
    /**
     * Sends the Reset Mode command, as defined by the FeliCa card specification, to the tag.
     */
    resetMode<NFCFeliCaTag>(): [Swift.Int, Swift.Int];
    /**
     * Sends the FeliCa command packet data to the tag.
     * @paramLabel commandPacket
     * @paramLabel completionHandler
     */
    sendFeliCaCommand<NFCFeliCaTag>(commandPacket: Foundation.Data, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * Sends the FeliCa command packet data to the tag.
     * @paramLabel commandPacket
     */
    sendFeliCaCommand<NFCFeliCaTag>(commandPacket: Foundation.Data): Foundation.Data;
    /**
     * Sends the Polling command as defined by FeliCa card specification to the tag.
     * @paramLabel systemCode
     * @paramLabel requestCode
     * @paramLabel timeSlot
     * @paramLabel resultHandler
     */
    polling<NFCFeliCaTag>(systemCode: Foundation.Data, requestCode: CoreNFC.NFCFeliCaPollingRequestCode, timeSlot: CoreNFC.NFCFeliCaPollingTimeSlot, resultHandler: (param0: (Swift.Result<CoreNFC.NFCFeliCaPollingResponse, Error>))=> void): void;
    /**
     * Sends the Request Service command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     * @paramLabel resultHandler
     */
    requestService<NFCFeliCaTag>(nodeCodeList: Foundation.Data[], resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Sends the Request Response command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel resultHandler
     */
    requestResponse<NFCFeliCaTag>(resultHandler: (param0: (Swift.Result<Swift.Int, Error>))=> void): void;
    /**
     * Sends the Read Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     * @paramLabel resultHandler
     */
    readWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[], resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Sends the Write Without Encryption command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel serviceCodeList
     * @paramLabel blockList
     * @paramLabel blockData
     * @paramLabel resultHandler
     */
    writeWithoutEncryption<NFCFeliCaTag>(serviceCodeList: Foundation.Data[], blockList: Foundation.Data[], blockData: Foundation.Data[], resultHandler: (param0: (Swift.Result<CoreNFC.NFCFeliCaStatusFlag, Error>))=> void): void;
    /**
     * Sends the Request System Code command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel resultHandler
     */
    requestSystemCode<NFCFeliCaTag>(resultHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Sends the Request Service V2 command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel nodeCodeList
     * @paramLabel resultHandler
     */
    requestServiceV2<NFCFeliCaTag>(nodeCodeList: Foundation.Data[], resultHandler: (param0: (Swift.Result<CoreNFC.NFCFeliCaRequsetServiceV2Response, Error>))=> void): void;
    /**
     * Sends the Request Specification Version command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel resultHandler
     */
    requestSpecificationVersion<NFCFeliCaTag>(resultHandler: (param0: (Swift.Result<CoreNFC.NFCFeliCaRequestSpecificationVersionResponse, Error>))=> void): void;
    /**
     * Sends the Reset Mode command, as defined by the FeliCa card specification, to the tag.
     * @paramLabel resultHandler
     */
    resetMode<NFCFeliCaTag>(resultHandler: (param0: (Swift.Result<CoreNFC.NFCFeliCaStatusFlag, Error>))=> void): void;
    /**
     * Sends the FeliCa command packet data to the tag.
     * @paramLabel commandPacket
     * @paramLabel resultHandler
     */
    sendFeliCaCommand<NFCFeliCaTag>(commandPacket: Foundation.Data, resultHandler: (param0: (Swift.Result<Foundation.Data, Error>))=> void): void;
}