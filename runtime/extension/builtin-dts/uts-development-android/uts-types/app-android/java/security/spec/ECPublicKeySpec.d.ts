import KeySpec from '../../../java/security/spec/KeySpec';
import ECPoint from '../../../java/security/spec/ECPoint';
import Class from '../../../java/lang/Class';
import ECParameterSpec from '../../../java/security/spec/ECParameterSpec';
export default class ECPublicKeySpec implements KeySpec {
    public static class: Class<ECPublicKeySpec>;
    public constructor(param0: ECPoint, param1: ECParameterSpec);
    public getParams(): ECParameterSpec;
    public getW(): ECPoint;
}
