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
  themeConfig:{
    nav:[{text:'课程目录',link:'/'},{text:'框架实验',link:'/lectures/05'}],
    socialLinks:[{icon:'github',link:'https://github.com/Vanisfor/CS329-Learning'}],
    sidebar:[{text:'中文精讲',items:lectures},{text:'逐页讲义',collapsed:true,items:lectures.map(x=>({...x,link:x.link.replace('lectures','slides')}))}],
    search:{provider:'local'},outline:{label:'本讲导航'},docFooter:{prev:'上一讲',next:'下一讲'}
  }
})

