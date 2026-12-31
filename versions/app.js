// Version comparison page. Independent of the four versions: own files, storage prefix and cache.
const V = [
 {id: 'V1.0', path: '../', tag: 'v1.0', zh: '原版（保持不变）', en: 'Original, untouched',
  did: ['18个页面：时间轴、主席、大事、人物、地图、图表等', '289件大事、17任主席、24场危机'],
  checks: ['33个文件的指纹与记录一致', '18个页面和738个弹窗打开无脚本错误', '已知问题见 V2.0 的审查记录（原版不修改）']},
 {id: 'V2.0', path: '../v2/', tag: 'v2.0', zh: '专业重设计与数据更正', en: 'Professional redesign and corrections',
  did: ['五个入口的新设计，手机底部导航', '数据序列写明定义、汇总方式、来源和授权', '核实标记、说法登记、审查记录、更正记录', '人物不重复计算；可分享链接、收藏、设置'],
  checks: ['数据测试 289 项通过', '804个弹窗和全部页面打开无错误', '320 至 1920 像素无横向滚动', '离线可打开；缓存和存储与原版分开']},
 {id: 'V2.5', path: '../v2-5/', tag: 'v2.5', zh: '互动学习版', en: 'Interactive learning',
  did: ['交互图表、金融时光机', '14个计算器和模拟器（附公式）', '1997与2008危机深读、危机比较', '央行实验室、马来西亚专题、测验和术语卡'],
  checks: ['数据测试 289 项、计算测试 37 项通过', '每个工具和页面在手机尺寸打开无错误', '时光机跨年份无缺值错误']},
 {id: 'V3.0', path: '../v3/', tag: 'v3.0', zh: 'Finance History 360 完整版', en: 'Finance History 360',
  did: ['新首页、产品与政策页面、授权清单', '科技投资史、知识网络、9:16演示模式', '四个学习等级、评估、完成记录、笔记'],
  checks: ['数据测试 289 项、计算测试 37 项通过', '演示导出、评估、完成记录、笔记导出可用', '320 至 1920 像素无横向滚动']}
];
const NOT = ['真实手机、安装提示、读屏软件和对比度检查', '大部分历史条目尚未逐条核实', '需求中的内容数量目标（如600件大事）未达到', '没有付款、账户或服务器；没有马来语版'];
// [feature, V1.0, V2.0, V2.5, V3.0]
const F = [['中英双语', 1, 1, 1, 1], ['离线与手机安装', 1, 1, 1, 1], ['数据来源与核实标记', 0, 1, 1, 1], ['历史数据更正', 0, 1, 1, 1], ['底部导航与新设计', 0, 1, 1, 1], ['收藏、分享链接', 0, 1, 1, 1], ['交互图表', 0, 0, 1, 1], ['时光机', 0, 0, 1, 1], ['计算器与模拟器', 0, 0, 1, 1], ['危机实验室', 0, 0, 1, 1], ['马来西亚专题', 0, 0, 1, 1], ['测验与学习路线', 0, 0, 1, 1], ['知识网络', 0, 0, 0, 1], ['科技投资史', 0, 0, 0, 1], ['竖屏演示模式', 0, 0, 0, 1], ['评估与完成记录', 0, 0, 0, 1], ['产品与政策页面', 0, 0, 0, 1]];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
document.getElementById('main').innerHTML = '<p class="small">四个版本各自独立。原网址不会自动跳到新版。</p>'
  + '<h2>打开各版本</h2>' + V.map(v => `<section class="v"><h3>${v.id} · ${esc(v.zh)}</h3><p class="small">${esc(v.en)} · Git tag ${v.tag}</p><a class="open" href="${v.path}">打开 ${v.id}</a><details><summary>完成报告</summary><ul>${v.did.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details><details><summary>验证结果（2026-12-31，无头浏览器）</summary><ul>${v.checks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details></section>`).join('')
  + '<h2>功能比较</h2><div class="scroll"><table><thead><tr><th>功能</th>' + V.map(v => `<th>${v.id}</th>`).join('') + '</tr></thead><tbody>' + F.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(x => `<td>${x ? '✓' : '—'}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>'
  + '<h2>前后对比截图</h2>' + [['home', '首页'], ['charts', '图表页']].map(([k, z]) => `<details><summary>${z}</summary><div class="shots">${[['v1', 'V1.0'], ['v2', 'V2.0'], ['v25', 'V2.5'], ['v3', 'V3.0']].map(([f, n]) => `<figure><img loading="lazy" src="shots/${f}-${k}.jpg" alt="${n} ${z}"><figcaption>${n}</figcaption></figure>`).join('')}</div></details>`).join('')
  + '<h2>报告</h2><ul><li><a href="reports/corrections.md">更正报告</a></li><li><a href="reports/duplicates.md">重复人物处理报告</a></li><li><a href="reports/deployment.md">部署与回退说明</a></li></ul>'
  + '<h2>没有验证或没有做的</h2><ul>' + NOT.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';
const KEY = 'fhver:theme', btn = document.getElementById('theme');
const theme = dark => { document.documentElement.classList.toggle('dark', dark); btn.textContent = dark ? '☀' : '☾'; try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (e) {} };
let saved = ''; try { saved = localStorage.getItem(KEY); } catch (e) {}
theme(saved === 'dark'); btn.onclick = () => theme(!document.documentElement.classList.contains('dark'));
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !/claude|anthropic/i.test(location.hostname)) navigator.serviceWorker.register('sw.js', {scope: './'}).catch(() => {});
