<!--
  - SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
  - SPDX-License-Identifier: AGPL-3.0-or-later
-->
<template>
	<NcSelect
		:modelValue="currentValue"
		:options="options"
		:aria-label-combobox="t('workflow_pdf_converter', 'PDF conversion')"
		:clearable="false"
		label="text"
		@update:modelValue="emitInput" />
</template>

<script>
import NcSelect from '@nextcloud/vue/components/NcSelect'

const pdfConvertOptions = [
	{
		id: 'keep;preserve',
		text: t('workflow_pdf_converter', 'Keep original, preserve existing PDFs'),
	},
	{
		id: 'keep;overwrite',
		text: t('workflow_pdf_converter', 'Keep original, overwrite existing PDF'),
	},
	{
		id: 'delete;preserve',
		text: t('workflow_pdf_converter', 'Delete original, preserve existing PDFs'),
	},
	{
		id: 'delete;overwrite',
		text: t('workflow_pdf_converter', 'Delete original, overwrite existing PDF'),
	},
]
export default {
	name: 'ConvertToPdf',
	components: { NcSelect },
	props: {
		modelValue: {
			default: pdfConvertOptions[0].id,
			type: String,
		},
	},

	emits: ['update:modelValue'],
	data() {
		return {
			options: pdfConvertOptions,
		}
	},

	computed: {
		currentValue() {
			const newValue = pdfConvertOptions.find((option) => option.id === this.modelValue)
			if (typeof newValue === 'undefined') {
				return pdfConvertOptions[0]
			}
			return newValue
		},
	},

	methods: {
		t,

		emitInput(value) {
			this.$emit('update:modelValue', '' + value.id)
		},
	},
}
</script>

<style scoped>
	.v-select {
		width: 400px;
		max-width: 100%;
	}
</style>
