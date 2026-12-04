import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
import PendingIntent from '../../../../android/app/PendingIntent';
import Icon from '../../../../android/graphics/drawable/Icon';
import WalletCard from '../../../../android/service/quickaccesswallet/WalletCard';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string, param1: Icon, param2: CharSequence, param3: PendingIntent);
    public setCardIcon(param0: Icon): Builder;
    public build(): WalletCard;
    public setCardLabel(param0: CharSequence): Builder;
}
