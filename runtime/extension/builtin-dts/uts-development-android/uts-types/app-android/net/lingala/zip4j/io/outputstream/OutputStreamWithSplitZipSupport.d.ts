import Class from '../../../../../java/lang/Class';
export default interface OutputStreamWithSplitZipSupport {
    getCurrentSplitFileCounter(): number;
    getFilePointer(): number;
}
