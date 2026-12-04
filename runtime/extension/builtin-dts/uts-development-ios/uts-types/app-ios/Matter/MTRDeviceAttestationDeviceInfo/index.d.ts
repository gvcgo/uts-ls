import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

export class MTRDeviceAttestationDeviceInfo extends ObjectiveC.NSObject{
    dacCertificate: Foundation.Data
    dacPAICertificate: Foundation.Data
    certificateDeclaration: Foundation.Data
}