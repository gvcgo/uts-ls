import Class from '../../../../java/lang/Class';
import Region from '../../../../android/graphics/Region';
export default class Region extends Region {
    public static class: Class<Region>;
    public fillScreenCounter: number;
    public constructor(param0: number);
    public constructor();
    public getFillScreenCounter(): number;
    public count(): void;
    public fillWholeScreen(): boolean;
}
