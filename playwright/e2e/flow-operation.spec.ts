/**
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { expect, test } from '@playwright/test'

test('change the conversion mode of a flow', async ({ page, request }) => {
	// The server knows a just enabled app only once its caches have expired
	await expect(async () => {
		const response = await request.post('/ocs/v2.php/apps/workflowengine/api/v1/workflows/global', {
			headers: {
				Authorization: `Basic ${btoa('admin:admin')}`,
				'OCS-APIRequest': 'true',
			},
			data: {
				class: 'OCA\\WorkflowPDFConverter\\Operation',
				name: '',
				checks: [{ class: 'OCA\\WorkflowEngine\\Check\\FileName', operator: 'is', value: 'report.odt' }],
				operation: 'keep;overwrite',
				entity: 'OCA\\WorkflowEngine\\Entity\\File',
				events: ['\\OCP\\Files::postCreate'],
			},
		})
		expect(response.ok()).toBe(true)
	}).toPass({ timeout: 30_000 })

	await page.goto('/index.php/login')
	await page.locator('#user').fill('admin')
	await page.locator('#password').fill('admin')
	await page.locator('#password').press('Enter')
	await page.waitForURL('**/apps/**')

	await page.goto('/index.php/settings/admin/workflow')
	const operation = page.locator('oca-workflow_pdf_converter-operation-convert')
	await expect(operation).toContainText('Keep original, overwrite existing PDF')

	await operation.getByRole('combobox').click()
	await expect(page.getByRole('option')).toHaveText([
		'Keep original, preserve existing PDFs',
		'Keep original, overwrite existing PDF',
		'Delete original, preserve existing PDFs',
		'Delete original, overwrite existing PDF',
	])
	await page.getByRole('option').filter({ hasText: 'Delete original, overwrite existing PDF' }).click()
	await page.getByRole('button', { name: 'Save' }).click()
	await expect(page.getByRole('button', { name: 'Active' })).toBeVisible()

	await page.reload()
	await expect(operation).toContainText('Delete original, overwrite existing PDF')
})
