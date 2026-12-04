import IkeSaProposal from '../../../../../android/net/ipsec/ike/IkeSaProposal';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addIntegrityAlgorithm(param0: number): Builder;
    public addPseudorandomFunction(param0: number): Builder;
    public addDhGroup(param0: number): Builder;
    public addEncryptionAlgorithm(param0: number, param1: number): Builder;
    public build(): IkeSaProposal;
}
