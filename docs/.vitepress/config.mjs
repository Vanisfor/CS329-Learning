import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
const lectures = readdirSync('docs/lectures').sort().map(file => ({
  text: readFileSync('docs/lectures/'+file,'utf8').split('\n')[0].slice(2).trim(),
  link: '/lectures/'+file.slice(0,-3)
}))
export default defineConfig({
  lang:'zh-CN', title:'CS329Z 学习笔记', base:'/CS329-Learning/',
  description:'斯坦福 Engineering AI Agents 中文精讲与逐页讲义',
  markdown:{image:{lazyLoading:true}},
  transformPageData({ relativePath, frontmatter }) {
    if (!relativePath.startsWith('slides/')) return
    const source = readFileSync('docs/' + relativePath, 'utf8')
    const chapters = []
    const slides = [...source.matchAll(/<template #p(\d+)>\s*<h2>([^<]+)<\/h2>/g)]
    if (slides.length !== frontmatter.pages) throw Error('Missing page title in ' + relativePath)
    slides.forEach(([, number, title], i) => {
      if (+number !== i + 1) throw Error('Unexpected page order in ' + relativePath)
      const last = chapters.at(-1)
      if (last?.title === title) last.end++
      else chapters.push({ title, start: i + 1, end: i + 1 })
    })
    frontmatter.chapters = chapters
    const notes = readFileSync('docs/lectures/' + frontmatter.number + '.md', 'utf8')
    frontmatter.references = notes.split(/^## /m).slice(1).flatMap(section => {
      const title = section.split('\n')[0].trim()
      const anchor = title.toLowerCase().replaceAll(' ', '-')
      return [...section.matchAll(/\/slides\/\d+#p(\d+)/g)].map(([, page]) => ({
        page: Number(page), title, anchor
      }))
    })
  },
  themeConfig:{
    nav:[{text:'课程目录',link:'/'},{text:'框架实验',link:'/lectures/05'}],
    socialLinks:[{icon:'github',link:'https://github.com/Vanisfor/CS329-Learning'}],
    sidebar:[{text:'课程目录',items:lectures}],
    search:{provider:'local'},outline:{label:'本讲导航'},docFooter:{prev:'上一讲',next:'下一讲'}
  }
})

