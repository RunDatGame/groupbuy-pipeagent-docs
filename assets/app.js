(function () {
  window.COURSE_STAGES = [
    { id: 'all', name: '全部 14 大专题' },
    { id: 's1', name: '阶段一：Java 基础与并发' },
    { id: 's2', name: '阶段二：Java 后端与 Spring' },
    { id: 's3', name: '阶段三：核心中间件全家桶' },
    { id: 's4', name: '阶段四：AI、商业架构与工程' }
  ];

  window.COURSE_CHAPTERS = [
    // 阶段一：Java 基础
    {
      id: '00a-java-base',
      stage: 's1',
      file: '00a-java-oop-core.html',
      num: '01',
      badge: '阶段一 · Java 地基',
      badgeClass: 'green',
      title: 'Java 基础与现代语法：数据类型、OOP 接口多态、泛型与 Stream 流',
      desc: '扫清阅读项目源码的所有语法障碍：int vs Long、Integer -128~127 缓存池、String 不可变、接口多态解耦、AppException 异常体系、Lambda、Stream 与 Optional。',
      projectTag: '双项目地基：Response<T> 泛型 / BaseDiscountStrategy / Stream 流水线',
      keywords: 'java 基础 integer string stringbuilder oop 接口 多态 异常 泛型 lambda stream optional 值传递'
    },
    {
      id: '00b-collections',
      stage: 's1',
      file: '00b-java-collections-jvm.html',
      num: '02',
      badge: '阶段一 · 集合底层',
      badgeClass: 'green',
      title: 'Java 集合框架全解：ArrayList 扩容、HashMap 红黑树与 ConcurrentHashMap',
      desc: '用结构图讲透 ArrayList 1.5 倍扩容、HashMap 数组+链表+红黑树（>8且>=64树化、尾插法、2的幂容量）以及 ConcurrentHashMap 的 CAS + synchronized 桶锁。',
      projectTag: '高频面试必问：HashMap / hashCode+equals / CopyOnWriteArrayList',
      keywords: '集合 arraylist linkedlist hashmap 红黑树 扩容 hashcode equals concurrenthashmap cas'
    },
    {
      id: '04-java',
      stage: 's1',
      file: '04-java-concurrent-jvm.html',
      num: '03',
      badge: '阶段一 · 并发与 JVM',
      badgeClass: 'green',
      title: 'Java 21 并发编程与 JVM 核心：JMM、锁升级、AQS、线程池与并发压测',
      desc: 'Java 21 Record 与虚拟线程；JMM 可见性与 volatile；synchronized 锁升级与 ReentrantLock；线程池 7 大参数；手写 CountDownLatch 并发压测；JVM 分代 GC。',
      projectTag: '双项目通用：DTO Record / ConcurrencyIT / 并发退款核销碰撞压测',
      keywords: 'java21 record 虚拟线程 jvm gc jmm volatile synchronized cas aqs 线程池 countdownlatch threadlocal'
    },

    // 阶段二：Java 后端与 Spring
    {
      id: '00c-web-http',
      stage: 's2',
      file: '00c-web-http-mvc.html',
      num: '04',
      badge: '阶段二 · Web 与 HTTP',
      badgeClass: '',
      title: 'Java Web 基础、HTTP/HTTPS 协议与 RESTful 后端请求全链路',
      desc: '从 DNS/TCP 三次握手到嵌入式 Tomcat DispatcherServlet；HTTP 报文与 200/401/403/502 状态码；统一 Response<T> 封装、全局异常拦截与 CORS 跨域原理。',
      projectTag: '双项目接口层：RestController / @Valid / ResponseCode / 跨域代理',
      keywords: 'http https tcp servlet tomcat dispatcherservlet restful cors 跨域 状态码 统一返回 filter interceptor'
    },
    {
      id: '00d-mybatis',
      stage: 's2',
      file: '00d-mybatis-data-access.html',
      num: '05',
      badge: '阶段二 · 后端持久层',
      badgeClass: '',
      title: '从 JDBC 到 MyBatis-Plus：HikariCP 连接池、防 SQL 注入与 PO/Entity/DTO',
      desc: '讲清为什么要用 HikariCP 连接池、MyBatis #{} 预编译与 ${} 注入漏洞区别、LambdaQueryWrapper 实战，以及为什么一个订单要拆成 PO / Entity / DTO。',
      projectTag: '持久层实战：TradeOrderPO / TradeOrder / RespDTO / LambdaQueryWrapper',
      keywords: 'jdbc hikaricp mybatis mybatis-plus #{} ${} sql注入 po dto entity 缓存'
    },
    {
      id: '05-spring',
      stage: 's2',
      file: '05-spring-security-ddd.html',
      num: '06',
      badge: '阶段二 · Spring 与架构',
      badgeClass: '',
      title: 'Spring Boot 3 自动装配、Security JWT 鉴权与 7 模块 DDD 架构治理',
      desc: '拆解 @SpringBootApplication 自动装配原理、IoC/AOP 与三级缓存、@Transactional 7 大失效坑、Spring Security 过滤链 + JWT 越权防线与 ArchUnit 红线。',
      projectTag: '双项目核心骨架：Spring Boot 3.5 / JwtAuthFilter / SecurityConfig / ArchitectureTest',
      keywords: 'spring boot 自动装配 starter conditional ioc aop 事务 失效 security jwt 鉴权 越权 ddd archunit'
    },

    // 阶段三：核心中间件全家桶
    {
      id: '01-redis',
      stage: 's3',
      file: '01-redis-mastery.html',
      num: '07',
      badge: '阶段三 · 重磅 Redis',
      badgeClass: 'rose',
      title: 'Redis 全面通关指南：底层结构、持久化、高可用集群、Redisson 与 Lua 库存',
      desc: '可替代系统网课：5+3 结构与底层编码、IO 多路复用单线程、Bitmap 人群标签、Lua 扣减与 M8 真实 Bug、穿透击穿雪崩、双写一致性、Redisson 看门狗与哨兵集群。',
      projectTag: '拼团项目：StockGateImpl / ActivityRepositoryImpl / 人群 Bitmap',
      keywords: 'redis bitmap lua redisson rlock 分布式锁 看门狗 持久化 rdb aof 穿透 击穿 雪崩 一致性 哨兵 集群'
    },
    {
      id: '02-mysql',
      stage: 's3',
      file: '02-mysql-innodb-tx.html',
      num: '08',
      badge: '阶段三 · MySQL & PG',
      badgeClass: 'amber',
      title: 'MySQL 8 & InnoDB 核心精讲：B+ 树索引、MVCC、锁机制与金融级算账 SQL',
      desc: '彻底看懂 B+ 树聚簇与回表、最左前缀、Explain 执行计划、ACID 与 MVCC ReadView、行锁间隙锁、CAS 无锁防超卖、主键游标分页、整型分算账与 Flyway 迁移。',
      projectTag: '双项目核心库：trade_order / coupon / Flyway V1~V9 / PostgreSQL 对比',
      keywords: 'mysql innodb 索引 b+树 explain mvcc 锁 间隙锁 cas for update 分页 游标 flyway bigdecimal postgresql'
    },
    {
      id: '03-rabbitmq',
      stage: 's3',
      file: '03-rabbitmq-outbox.html',
      num: '09',
      badge: '阶段三 · 消息队列',
      badgeClass: 'amber',
      title: 'RabbitMQ 与可靠消息分布式事务：Outbox 发件箱 + Inbox 收件箱实战',
      desc: '从 AMQP Exchange/Queue 模型讲起，剖析 Publisher Confirm + Return 路由确认、手动 ACK、死信队列 DLX，以及用本地消息表+幂等收件箱保障发券/退款/分账绝不丢单。',
      projectTag: '拼团项目：OutboxDispatcher / RabbitConfig / IssueCouponPackCmdExe / Inbox',
      keywords: 'rabbitmq amqp exchange queue confirm return ack nack 死信 dlx outbox inbox 分布式事务 幂等'
    },
    {
      id: '06-cloud',
      stage: 's3',
      file: '06-cloud-sentinel-xxljob.html',
      num: '10',
      badge: '阶段三 · 治理与调度',
      badgeClass: 'amber',
      title: '微服务治理与调度实战：Nacos、Sentinel 限流熔断、XXL-JOB 与 Prometheus',
      desc: '讲清 Nacos 注册配置与动态开关降级、Sentinel 滑动窗/令牌桶/漏桶及 blockHandler 区别、XXL-JOB 分布式调度对比 @Scheduled 及 Prometheus + Grafana 埋点监控。',
      projectTag: '拼团项目：MarketTrialController / TradeJobHandler / BizMetrics',
      keywords: 'nacos sentinel 限流 熔断 降级 blockhandler xxl-job 定时任务 prometheus grafana actuator'
    },
    {
      id: '10-middleware',
      stage: 's3',
      file: '10-middleware-nginx-pgvector-aviator.html',
      num: '11',
      badge: '阶段三 · 网关与扩展中间件',
      badgeClass: 'amber',
      title: '中间件补全：Nginx 反向代理与负载均衡、PgVector 向量库与 Aviator 引擎',
      desc: '补齐 Nginx 静态托管/反向代理/SSE 缓冲关闭与 4 大负载均衡策略、PostgreSQL pgvector HNSW 检索原理，以及 Aviator 表达式字节码编译与沙箱防 RCE 注入。',
      projectTag: '双项目中间件：Nginx 部署 / PgVectorStore / AviatorExprEvaluator',
      keywords: 'nginx 反向代理 负载均衡 静态 跨域 pgvector 向量 aviator 规则引擎 沙箱'
    },

    // 阶段四：AI 应用、商业实战与工程化
    {
      id: '07-ai',
      stage: 's4',
      file: '07-ai-agent-springai-rag.html',
      num: '12',
      badge: '阶段四 · AI Agent 全栈',
      badgeClass: 'rose',
      title: 'AI 应用开发全栈实战：Spring AI Alibaba、MCP 协议、RAG 与 Agent 护栏',
      desc: '紧扣 PipeScope 项目讲透大模型工程底座：Function Calling 与 MCP ToolCallbackProvider、RAG 切片与 PgVector、ReAct StateGraph、ToolPolicy 权限护栏、SSE 与评测降级。',
      projectTag: 'PipeScope 项目：Spring AI 1.1.8 / McpToolConfiguration / PgVector / ToolPolicy',
      keywords: 'spring ai alibaba mcp agent rag pgvector hnsw embedding toolpolicy sse 流式 护栏 react stategraph'
    },
    {
      id: '08-business',
      stage: 's4',
      file: '08-commerce-ledger-business.html',
      num: '13',
      badge: '阶段四 · 真实商业架构',
      badgeClass: 'rose',
      title: '商业交易精讲：券包部分退款尾差、限时反核销与不可变清结算对账系统',
      desc: '直接对标美团/抖音生活服务（goodlife/v1）与支付宝账务中台，带 5 张高清工程蓝图，手把手吃透末行尾差、四道锁反核销、红字冲正不可变账本与三方资金守恒对账。',
      projectTag: '拼团项目 v2.0 核心业务闭环（附 5 张高清工程蓝图）',
      keywords: '部分退款 尾差 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '09-eng',
      stage: 's4',
      file: '09-engineering-docker-vue.html',
      num: '14',
      badge: '阶段四 · 全栈工程排障',
      badgeClass: '',
      title: '全栈工程基建与排障手册：Maven、Docker Compose、Testcontainers 与 Vue 3',
      desc: '覆盖两个项目的工程落地工具：Maven 多模块构建、Docker 容器网络与健康检查、Testcontainers 真实容器集成测试、Vue 3 + React/Three.js + Python Worker 协同与排错清单。',
      projectTag: '双项目工程化：docker-compose / ConcurrencyIT / Vue 3 / React+Three.js',
      keywords: 'maven docker compose testcontainers vue3 pinia axios react threejs python worker 排障'
    }
  ];

  // Theme handling
  const savedTheme = localStorage.getItem('study_blog_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('study_blog_theme', next);
    updateThemeBtn();
  };

  function updateThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = isDark ? '☀️ 浅色阅读' : '🌙 夜间模式';
  }

  window.toggleDone = function (chapterId) {
    const key = 'study_done_' + chapterId;
    const next = localStorage.getItem(key) === '1' ? '0' : '1';
    localStorage.setItem(key, next);
    renderDoneState(chapterId);
  };

  function renderDoneState(chapterId) {
    const btn = document.getElementById('mark-done-btn');
    if (!btn) return;
    const done = localStorage.getItem('study_done_' + chapterId) === '1';
    btn.textContent = done ? '✅ 已学完本专题（点击取消）' : '⬜ 标记本专题为已学完';
    btn.classList.toggle('btn-primary', !done);
  }

  function injectChrome() {
    const isChapter = !!document.body.getAttribute('data-chapter');
    const homeHref = isChapter ? '../index.html' : 'index.html';
    const topbar = document.getElementById('site-topbar');
    if (topbar) {
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">学</span>
          <span>Java 全栈与 AI 项目实战博客</span>
        </a>
        <div class="topbar-actions">
          ${isChapter ? `<a class="btn" href="${homeHref}">🏠 返回 4 阶段地图</a>` : ''}
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    const curId = document.body.getAttribute('data-chapter');
    if (sidebar) {
      const stages = window.COURSE_STAGES.filter(s => s.id !== 'all');
      const groupedHtml = stages.map(st => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span>${ch.num}. ${ch.title.split('：')[0]}</span>
            <span style="font-size:12px;color:var(--success);font-weight:800;">${done}</span>
          </a>`;
        }).join('');
        return `<div class="side-title" style="margin-top:14px;">${st.name}</div>${rows}`;
      }).join('');
      sidebar.innerHTML = groupedHtml;
    }

    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const idx = window.COURSE_CHAPTERS.findIndex(c => c.id === curId);
      const prev = idx > 0 ? window.COURSE_CHAPTERS[idx - 1] : null;
      const next = idx < window.COURSE_CHAPTERS.length - 1 ? window.COURSE_CHAPTERS[idx + 1] : null;
      footer.className = 'article-footer';
      footer.innerHTML = `
        <div>${prev ? `<a class="btn" href="${prev.file}">← 上一章：${prev.num}. ${prev.title.split('：')[0]}</a>` : `<a class="btn" href="../index.html">← 返回首页</a>`}</div>
        <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本专题为已学完</button>
        <div>${next ? `<a class="btn" href="${next.file}">下一章：${next.num}. ${next.title.split('：')[0]} →</a>` : `<a class="btn" href="../index.html">全部学完 · 回首页 →</a>`}</div>
      `;
      renderDoneState(curId);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    updateThemeBtn();

    const bar = document.getElementById('progress-bar');
    if (bar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
      });
    }

    const toc = document.getElementById('toc-list');
    const article = document.querySelector('.article');
    if (toc && article) {
      const headings = article.querySelectorAll('h2, h3');
      headings.forEach((hd, idx) => {
        if (!hd.id) hd.id = 'sec-' + idx;
        const a = document.createElement('a');
        a.href = '#' + hd.id;
        a.textContent = hd.textContent;
        if (hd.tagName === 'H3') a.classList.add('h3');
        toc.appendChild(a);
      });
      const links = toc.querySelectorAll('a');
      window.addEventListener('scroll', () => {
        let current = '';
        headings.forEach(hd => {
          if (window.scrollY >= hd.offsetTop - 110) current = hd.id;
        });
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
      });
    }

    document.querySelectorAll('.code-wrap').forEach(wrap => {
      const btn = wrap.querySelector('.copy-btn');
      const code = wrap.querySelector('pre');
      if (!btn || !code) return;
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.innerText);
          btn.textContent = '已复制 ✓';
          setTimeout(() => (btn.textContent = '复制代码'), 1600);
        } catch {
          btn.textContent = '复制失败';
        }
      });
    });

    document.querySelectorAll('.qa-q').forEach(q => {
      q.addEventListener('click', () => {
        const card = q.closest('.qa-card');
        card.classList.toggle('open');
        const icon = q.querySelector('.qa-icon');
        if (icon) icon.textContent = card.classList.contains('open') ? '收起 ▲' : '看解析 ▼';
      });
    });
  });
})();
