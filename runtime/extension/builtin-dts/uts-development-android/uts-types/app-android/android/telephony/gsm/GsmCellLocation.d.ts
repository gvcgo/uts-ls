import Bundle from '../../../android/os/Bundle';
import CellLocation from '../../../android/telephony/CellLocation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class GsmCellLocation extends CellLocation {
    public static class: Class<GsmCellLocation>;
    public constructor();
    public constructor(param0: Bundle);
    public toString(): string;
    public equals(param0: Object): boolean;
    public fillInNotifierBundle(param0: Bundle): void;
    public getPsc(): number;
    public getCid(): number;
    public setLacAndCid(param0: number, param1: number): void;
    public setStateInvalid(): void;
    public getLac(): number;
    public hashCode(): number;
}
