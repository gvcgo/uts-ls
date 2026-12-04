import Class from '../../../../../java/lang/Class';
import ChildSaProposal from '../../../../../android/net/ipsec/ike/ChildSaProposal';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addIntegrityAlgorithm(param0: number): Builder;
    public build(): ChildSaProposal;
    public addDhGroup(param0: number): Builder;
    public addEncryptionAlgorithm(param0: number, param1: number): Builder;
}
