import List from '../../../../java/util/List';
import DigitalSignature from '../../../../net/lingala/zip4j/model/DigitalSignature';
import Class from '../../../../java/lang/Class';
export default class CentralDirectory {
    public static class: Class<CentralDirectory>;
    public constructor();
    public getDigitalSignature(): DigitalSignature;
    public getFileHeaders(): List<any>;
    public setFileHeaders(param0: List<any>): void;
    public setDigitalSignature(param0: DigitalSignature): void;
}
