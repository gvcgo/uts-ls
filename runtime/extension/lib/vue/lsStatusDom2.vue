<template>
    <q-view layout="vbox" id="scrollView">
        <q-group-box id="statusItemTarget" :title="title" layout="vbox" :layout-spacing="0">
            <q-label id="multiTargetTipLabel" :text="multiTargetTip"></q-label>
            <q-view layout="hbox" id="rowContainer">
                <q-view layout="vbox" id="colunmContainer">
                    <q-checkbox id="platformSwitchCheckBox" v-for="target in targetFirstColumnList"
                        :text="getShowTargetText(target.targetName)" :checked="target.selected"
                        @clicked="on_platformSwitchCheckBox_clicked($event, target.targetName)" />
                    <q-view vertical-size-policy="Expanding"></q-view>
                </q-view>
                <q-view layout="vbox" id="colunmContainer">
                    <q-checkbox id="platformSwitchCheckBox" v-for="target in targetSecondColumnList"
                        :text="getShowTargetText(target.targetName)" :checked="target.selected"
                        @clicked="on_platformSwitchCheckBox_clicked($event, target.targetName)" />
                    <q-view vertical-size-policy="Expanding"></q-view>
                </q-view>
            </q-view>
        </q-group-box>
        <q-view layout="vbox" id="grayingContainer">
            <q-checkbox id="grayingCheckBox" :text="grayingTitle" :checked="enableConditionalCompilationGraying"
                @clicked="onGrayingCheckBoxClicked" />
            <q-label id="grayingDetailLabel" :text="grayingDetail"></q-label>
        </q-view>
        <q-view vertical-size-policy="Expanding"></q-view>
    </q-view>
</template>

<script>
    const enable_conditional_compilation_graying_key = "enable.conditional.compilation.graying";

    export default {
        data() {
            return {
                targetList: [
                    { targetName: "APP-ANDROID", selected: false },
                    { targetName: "APP-IOS", selected: false },
                    { targetName: "APP-HARMONY", selected: false },
                    { targetName: "WEB", selected: false },
                    { targetName: "MP-WEIXIN", selected: false },
                    { targetName: "MP-ALIPAY", selected: false },
                ],
                // 保存更新的配置项
                updatedConfig: {},
            };
        },
        computed: {
            targetFirstColumnList() {
                return this.targetList.filter((_, index) => (index + 1) % 2 !== 0);
            },
            targetSecondColumnList() {
                return this.targetList.filter((_, index) => (index + 1) % 2 === 0);
            },
        },
        mounted() {
            const targets = this.targets || [];
            this.targetList.forEach((item) => {
                item.selected = targets.includes(item.targetName);
            });
            this.updateUi();
        },
        methods: {
            getShowTargetText(target) {
                switch (target) {
                    case "APP-ANDROID": return "Android";
                    case "APP-IOS": return "iOS";
                    case "APP-HARMONY": return "Harmony";
                    case "WEB": return "Web";
                    case "MP-WEIXIN": return "MP-WEIXIN";
                    case "MP-ALIPAY": return "MP-ALIPAY";
                    default: return "-";
                }
            },
            on_platformSwitchCheckBox_clicked(ele, targetName) {
                const checked = ele.target.checked;
                const item = this.targetList.find((target) => target.targetName === targetName);
                if (item) item.selected = checked;
                this.updateUi();
            },
            // 置灰开关点击: 仅暂存与初始值不同的修改, 点击确定后才写入配置
            onGrayingCheckBoxClicked(ele) {
                const checked = ele.target.checked;
                if (this.enableConditionalCompilationGraying == checked) {
                    delete this.updatedConfig[enable_conditional_compilation_graying_key];
                } else {
                    this.updatedConfig[enable_conditional_compilation_graying_key] = checked;
                }
            },
        },
    };
</script>

<style lang="qss">
    #scrollView {
        width: 100%;
        background: transparent;
        border: none;
    }

    #scrollView QFrame {
        width: 100%;
        background: transparent;
        border: none;
    }

    #statusItemTarget {
        min-height: 140px;
        max-height: 140px;
    }

    QWidget#rowContainer {
        padding-left: 15px;
        padding-top: 10px;
    }

    QWidget#colunmContainer {
        padding: 0px;
    }

    QWidget#grayingContainer {
        margin-top: 6px;
        padding-left: 3px;
    }

    QCheckBox#grayingCheckBox {
        margin-top: 2px;
        margin-bottom: 2px;
    }

    QLabel#grayingDetailLabel {
        min-height: 18px;
        max-height: 18px;
        color: #b6b19d;
        font-size: 12px;
        margin-left: 12px;
    }

    QLabel#multiTargetTipLabel {
        min-height: 18px;
        max-height: 18px;
        color: #b6b19d;
        font-size: 12px;
        margin-left: 15px;
        margin-top: 6px;
    }

    QCheckBox {
        font-size: 13px;
        color: #405e42;
        min-height: 15px;
        max-height: 15px;
    }
    QCheckBox::indicator::unchecked {
        image: url(:/hxui/resource/chbx.png);
    }
    QCheckBox::indicator::unchecked:hover {
        image: url(:/hxui/resource/chbx-hover.png);
    }
    QCheckBox::indicator::checked {
        image: url(:/hxui/resource/chbx-checked.png);
    }
    QCheckBox::indicator::checked:disabled {
        image: url(:/hxui/resource/chbx-checked-disable.png);
    }
    QCheckBox::indicator::unchecked:pressed,
    QCheckBox::indicator::checked:pressed {
        image: url(:/hxui/resource/chbx-pressed.png);
    }
    QCheckBox::indicator:disabled {
        image: url(:/hxui/resource/chbx.png);
    }

    QCheckBox#platformSwitchCheckBox {
        margin-top: 6px;
        margin-bottom: 6px;
    }
</style>
