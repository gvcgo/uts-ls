import Canvas from '../../android/graphics/Canvas';
import Paint from '../../android/graphics/Paint';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class Movie {
    public static class: Class<Movie>;
    public height(): number;
    public draw(param0: Canvas, param1: number, param2: number, param3: Paint): void;
    protected finalize(): void;
    public isOpaque(): boolean;
    public draw(param0: Canvas, param1: number, param2: number): void;
    public width(): number;
    public setTime(param0: number): boolean;
    public duration(): number;
    public static decodeStream(param0: InputStream): Movie;
    public static decodeFile(param0: string): Movie;
    public static decodeByteArray(param0: number[], param1: number, param2: number): Movie;
}
