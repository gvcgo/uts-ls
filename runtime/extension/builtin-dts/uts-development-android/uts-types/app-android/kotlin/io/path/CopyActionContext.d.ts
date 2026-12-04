import { CopyActionResult } from '../../../kotlin/io/path/CopyActionResult';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default interface CopyActionContext {
    copyToIgnoringExistingDirectory(param0: Path, param1: Path, param2: boolean): CopyActionResult;
}
