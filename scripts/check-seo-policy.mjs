// Exercise the actual managed helper + app bootstrap with MonstarX's bad list.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

const text = readFileSync('src/seo.config.ts', 'utf8')
const config = JSON.parse(text.split('export const seo: SeoConfig =')[1].split('\n\nexport default')[0])
config.privatePaths = [...config.paths, '/future-private-page']
config.paths = [...config.paths, '/future-private-page']

const compile = (path) => ts.transpileModule(readFileSync(path, 'utf8'), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText
const moduleUrl = (source) => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
const managed = compile('src/lib/monstarx/seo.ts')
  .replace(/import\.meta\.glob\([^)]*\)/, () => JSON.stringify({ fixture: { seo: config } }))
  .replaceAll('import.meta.env.DEV', 'false')
const managedUrl = moduleUrl(managed)
const seo = await import(managedUrl)
assert.equal(seo.pageSeo('/').noindex, true)

const bootstrap = compile('src/data/public-seo.ts')
  .replace(/from ['"]@\/lib\/monstarx\/seo['"]/, () => `from ${JSON.stringify(managedUrl)}`)
await import(moduleUrl(bootstrap))

for (const path of ['/', '/menu', '/story', '/gather', '/visit', '/work-from-cafe-pj']) {
  assert.equal(seo.pageSeo(path).noindex, false, path)
}
assert.equal(seo.pageSeo('/account').noindex, true)
assert.equal(seo.pageSeo('/login').noindex, true)
assert.equal(seo.pageSeo('/future-private-page').noindex, true)
assert.equal((seo.sitemapXml(seo.appPagePaths()).match(/<loc>/g) || []).length, 6)
assert.ok(seo.llmsTxt(seo.appPagePaths()).includes('## Pages'))

seo.seoConfig.pages.find((page) => page.path === '/menu').noindex = true
assert.equal(seo.pageSeo('/menu').noindex, true, 'Owner page exclusions must win')
assert.ok(!seo.llmsTxt(seo.appPagePaths()).includes('](https://twitchcafepj.com/menu)'))
seo.seoConfig.indexable = false
assert.equal(seo.pageSeo('/').noindex, true, 'Owner global indexing switch must win')
console.log('Regenerated private lists are corrected; account/future private routes and owner exclusions remain protected.')
