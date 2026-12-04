import CopyActionContext from '../../../kotlin/io/path/CopyActionContext';
import { CopyActionResult } from '../../../kotlin/io/path/CopyActionResult';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default class DefaultCopyActionContext implements CopyActionContext {
    public static class: Class<DefaultCopyActionContext>;
    public static INSTANCE: DefaultCopyActionContext;
    public static copyToIgnoringExistingDirectory(param0: Path, param1: Path, param2: boolean): CopyActionResult;
}
