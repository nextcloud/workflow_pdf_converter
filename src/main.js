/**
 * SPDX-FileCopyrightText: 2019 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineCustomElement } from 'vue'
import ConvertToPdf from './ConvertToPdf.vue'

const customElementId = 'oca-workflow_pdf_converter-operation-convert'

// The settings page and the component library style the light DOM only
window.customElements.define(customElementId, defineCustomElement(ConvertToPdf, { shadowRoot: false }))

OCA.WorkflowEngine.registerOperator({
	id: 'OCA\\WorkflowPDFConverter\\Operation',
	operation: 'keep;preserve',
	element: customElementId,
	color: '#dc5047',
})
