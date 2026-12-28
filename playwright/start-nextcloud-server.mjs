/*!
 * SPDX-FileCopyrightText: 2026 Nextcloud GmbH and Nextcloud contributors
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import {
	configureNextcloud,
	startNextcloud,
	stopNextcloud,
	waitOnNextcloud,
} from '@nextcloud/e2e-test-server/docker'
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

/**
 * Get the server branch for the Nextcloud version this app supports.
 */
function getServerBranch() {
	const version = readFileSync('appinfo/info.xml', 'utf-8').match(/max-version="(\d+)"/)[1]
	const branch = `stable${version}`
	const refs = execSync(`git ls-remote --heads https://github.com/nextcloud/server.git ${branch}`, { encoding: 'utf-8' })
	return refs ? branch : 'master'
}

async function stop() {
	await stopNextcloud()
	process.exit(0)
}

process.on('SIGTERM', stop)
process.on('SIGINT', stop)

const ip = await startNextcloud(getServerBranch(), true, { exposePort: 8089 })
await waitOnNextcloud(ip)
await configureNextcloud(['workflow_pdf_converter'])

// Keep the process alive until Playwright stops it
setInterval(() => {}, 60_000)
