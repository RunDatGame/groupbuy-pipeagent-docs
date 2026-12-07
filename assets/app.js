(function () {
  window.COURSE_CHAPTERS = [
    {
      id: '01-redis',
      file: '01-redis-mastery.html',
      num: '01',
      badge: '重磅专题 · 替代网课',
      badgeClass: 'rose',
      title: 'Redis 全面通关指南：从底层数据结构到高并发分布式锁与 Lua 原子库存',
      desc: '彻底讲透 5 大结构+Bitmap、IO 多路复用单线程、RDB/AOF 持久化、淘汰策略、主从哨兵集群、穿透/击穿/雪崩、缓存双写一致性、Redisson 看门狗与本项目 M8 真实踩坑修复。',
      projectTag: '拼团项目：StockGateImpl / ActivityRepositoryImpl / 人群 Bitmap',
      keywords: 'redis bitmap lua redisson rlock 分布式锁 看门狗 持久化 rdb aof 穿透 击穿 雪崩 一致性 哨兵 集群'
    },
    {
      id: '02-mysql',
      file: '02-mysql-innodb-tx.html',
      num: '02',
      badge: '核心存储',
      badgeClass: '',
      title: 'MySQL 8 & InnoDB 核心精讲：B+ 树索引、MVCC、锁机制与金融级算账 SQL',
      desc: '用图解学会 B+ 树索引与回表、最左前缀、Explain 执行计划、事务 ACID 与 MVCC ReadView、行锁/间隙锁/临键锁、CAS 无锁防超卖、主键游标分页、整型分算账与 Flyway 迁移。',
      projectTag: '双项目通用：trade_order / coupon / Flyway V1~V9 / PostgreSQL 对比',
      keywords: 'mysql innodb 索引 b+树 explain mvcc 锁 间隙锁 cas for update 分页 游标 flyway bigdecimal'
    },
    {
      id: '03-rabbitmq',
      file: '03-rabbitmq-outbox.html',
      num: '03',
      badge: '异步通信',
      badgeClass: 'amber',
      title: 'RabbitMQ 与可靠消息分布式事务：Outbox 发件箱 + Inbox 收件箱实战',
      desc: '从 AMQP 模型与 Exchange 路由讲起，手把手拆解 Publisher Confirm + Return、手动 ACK 与死信队列 DLX，以及大厂如何用本地消息表+幂等收件箱解决“发券/退款/跨店分账不丢不重”。',
      projectTag: '拼团项目：OutboxDispatcher / RabbitConfig / IssueCouponPackCmdExe / Inbox',
      keywords: 'rabbitmq amqp exchange queue confirm return ack nack 死信 dlx outbox inbox 分布式事务 幂等'
    },
    {
      id: '04-java',
      file: '04-java-concurrent-jvm.html',
      num: '04',
      badge: '语言内功',
      badgeClass: 'green',
      title: 'Java 21 并发编程与 JVM 核心：JMM、锁升级、AQS、线程池与并发压测',
      desc: 'Java 21 Record/Switch/虚拟线程实战；JMM 可见性与 volatile；synchronized 锁升级与 ReentrantLock；线程池 7 大参数与拒绝策略；CompletableFuture 与 CountDownLatch 并发单测写法；JVM 内存与 GC。',
      projectTag: '双项目通用：DTO Record / ConcurrencyIT / 并发退款核销碰撞压测',
      keywords: 'java21 record 虚拟线程 jvm gc jmm volatile synchronized cas aqs 线程池 countdownlatch'
    },
    {
      id: '05-spring',
      file: '05-spring-security-ddd.html',
      num: '05',
      badge: '框架与架构',
      badgeClass: '',
      title: 'Spring Boot 3、Security + JWT 鉴权与 7 模块 DDD + ArchUnit 架构治理',
      desc: '吃透 IoC/Bean 生命周期、AOP 与动态代理、@Transactional 7 大失效坑、Spring Security 过滤器链与 BCrypt + JWT 越权隔离、为什么用 7 模块 DDD 架构及策略+责任链+Aviator 规则沙箱。',
      projectTag: '双项目通用：JwtAuthFilter / SecurityConfig / ArchitectureTest / AviatorExprEvaluator',
      keywords: 'spring boot ioc aop 事务 失效 spring security jwt 鉴权 越权 ddd archunit aviator 策略模式'
    },
    {
      id: '06-cloud',
      file: '06-cloud-sentinel-xxljob.html',
      num: '06',
      badge: '治理与调度',
      badgeClass: 'amber',
      title: '微服务治理与调度实战：Nacos、Sentinel 限流熔断、XXL-JOB 与 Prometheus',
      desc: '讲清 Nacos 注册中心与配置热更新（含本地关闭技巧）、Sentinel 滑动时间窗/令牌桶限流与 blockHandler、XXL-JOB 分布式调度对比 @Scheduled 及 Prometheus + Grafana 业务埋点监控。',
      projectTag: '拼团项目：MarketTrialController / TradeJobHandler / BizMetrics',
      keywords: 'nacos sentinel 限流 熔断 降级 blockhandler xxl-job 定时任务 prometheus grafana actuator'
    },
    {
      id: '07-ai',
      file: '07-ai-agent-springai-rag.html',
      num: '07',
      badge: 'AI 工程全栈',
      badgeClass: 'rose',
      title: 'AI 应用开发全栈实战：Spring AI Alibaba、MCP 协议、RAG 与 Agent 护栏',
      desc: '紧扣 PipeScope 项目讲透大模型工程底座：Function Calling 与 MCP Server/ToolCallback、RAG 切片与 PgVector HNSW 检索、ReAct 与 StateGraph 编排、ToolPolicy 权限护栏、审计日志与降级评测。',
      projectTag: 'PipeScope 项目：Spring AI 1.1.8 / McpToolConfiguration / PgVector / ToolPolicy',
      keywords: 'spring ai alibaba mcp agent rag pgvector hnsw embedding toolpolicy sse 流式 护栏 react stategraph'
    },
    {
      id: '08-business',
      file: '08-commerce-ledger-business.html',
      num: '08',
      badge: '真实商业架构',
      badgeClass: 'green',
      title: '商业交易精讲：券包部分退款尾差、限时反核销与不可变清结算对账系统',
      desc: '直接对标美团/抖音生活服务（goodlife/v1）与支付宝账务中台，带 5 张高清工程蓝图，手把手吃透末行尾差、四道锁反核销、红字冲正不可变账本与三方资金守恒对账。',
      projectTag: '拼团项目 v2.0 核心业务闭环（附 5 张高清工程蓝图）',
      keywords: '部分退款 尾差 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '09-eng',
      file: '09-engineering-docker-vue.html',
      num: '09',
      badge: '全栈工程化',
      badgeClass: '',
      title: '全栈工程基建与排障手册：Maven、Docker Compose、Testcontainers 与 Vue 3',
      desc: '覆盖两个项目的工程落地工具：Maven 多模块依赖与 mvnw、Docker 容器网络与健康检查、Testcontainers 真实容器集成测试、Vue 3 + Pinia + Axios / React + Three.js 联调及本地报错速查。',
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
          <span>个人全栈学习博客 · 实战技术百科</span>
        </a>
        <div class="topbar-actions">
          ${isChapter ? `<a class="btn" href="${homeHref}">🏠 返回学习地图</a>` : ''}
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    const curId = document.body.getAttribute('data-chapter');
    if (sidebar) {
      const linksHtml = window.COURSE_CHAPTERS.map(ch => {
        const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
        const active = ch.id === curId ? 'active' : '';
        return `<a class="nav-link ${active}" href="${ch.file}">
          <span>${ch.num}. ${ch.title.split('：')[0]}</span>
          <span style="font-size:12px;color:var(--success);font-weight:800;">${done}</span>
        </a>`;
      }).join('');
      sidebar.innerHTML = `<div class="side-title">全部 9 大核心专题</div>${linksHtml}`;
    }

    // Inject prev/next footer on chapter pages
    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const idx = window.COURSE_CHAPTERS.findIndex(c => c.id === curId);
      const prev = idx > 0 ? window.COURSE_CHAPTERS[idx - 1] : null;
      const next = idx < window.COURSE_CHAPTERS.length - 1 ? window.COURSE_CHAPTERS[idx + 1] : null;
      footer.className = 'article-footer';
      footer.innerHTML = `
        <div>${prev ? `<a class="btn" href="${prev.file}">← 上一章：${prev.num}. ${prev.title.split('：')[0]}</a>` : `<a class="btn" href="../index.html">← 返回首页</a>`}</div>
        <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本专题为已学完</button>
        <div>${next ? `<a class="btn" href="${next.file}">下一章：${next.num}. ${next.title.split('：')[0]} →</a>` : `<a class="btn" href="../index.html">全部完成 · 回首页 →</a>`}</div>
      `;
      renderDoneState(curId);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    updateThemeBtn();

    // Reading progress bar
    const bar = document.getElementById('progress-bar');
    if (bar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
      });
    }

    // Auto-build right TOC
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

    // Copy code buttons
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

    // Collapsible Q&A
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
