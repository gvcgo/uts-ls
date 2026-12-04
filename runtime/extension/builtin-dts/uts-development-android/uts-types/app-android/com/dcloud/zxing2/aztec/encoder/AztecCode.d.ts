import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Class from '../../../../../java/lang/Class';
export default class AztecCode {
    public static class: Class<AztecCode>;
    public constructor();
    public setSize(param0: number): void;
    public setCodeWords(param0: number): void;
    public setCompact(param0: boolean): void;
    public isCompact(): boolean;
    public getSize(): number;
    public getMatrix(): BitMatrix;
    public getLayers(): number;
    public getCodeWords(): number;
    public setLayers(param0: number): void;
    public setMatrix(param0: BitMatrix): void;
}
