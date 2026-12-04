import { DeprecationLevel } from '../../kotlin/DeprecationLevel';
import Annotation from '../../java/lang/annotation/Annotation';
import Class from '../../java/lang/Class';
import { RequireKotlinVersionKind } from '../../kotlin/internal/RequireKotlinVersionKind';
import Container from '../../kotlin/internal/RequireKotlin/Container';
export default interface RequireKotlin extends Annotation {
    static Container: typeof Container;
    errorCode(): number;
    level(): DeprecationLevel;
    version(): string;
    message(): string;
    versionKind(): RequireKotlinVersionKind;
}
