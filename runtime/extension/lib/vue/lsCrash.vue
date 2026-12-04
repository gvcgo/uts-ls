<template>
	<q-scroll-view layout="vbox" id="scrollView">
		<q-view layout="vbox">
			<q-view layout="hbox" id="errLogView">
				<q-source-editor font-size="12" :text="carshLogs" :word-wrap="true" end-at-last-line="true" @modified="setStep"></q-source-editor>
			</q-view>
		</q-view>
	</q-scroll-view>
</template>

<script>
const vscode = require("vscode");

export default {
	data() {
		return {};
	},
	async created() {},
	async mounted() {},
	computed: {},
	methods: {
		async setErrText(text) {
			this.carshLogs = text;
			await this.updateUi();
		},
		async setStep(e) {
			if (this.carshLogs !== e.target.text) {
				this.carshLogs = e.target.text;
			}
			await this.updateUi();
		},
	},
};
</script>

<style lang="qss">
#scrollView {
	width: 100%;
	/* height: 100%; */
	background: transparent;
	border: none;
}

#errLogView {
		width: 100%;
		min-height: 40px;
		background-color: transparent;
}
</style>
