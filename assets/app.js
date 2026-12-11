(function () {
  window.COURSE_STAGES = [
    {
      id: 'all',
      shortName: '全部阶段',
      name: '全部 8 个演进阶段',
      problem: '按真实业务系统的演进顺序组织实践与底层原理。'
    },
    {
      id: 'u0',
      shortName: 'Stage 0 · 起步与基础',
      name: 'Stage 0 · 工程概览、开发环境与 Java 语言基础',
      problem: '建立后端架构演进视角，配置本地工具链，夯实 Java 语法、集合与计算机基础。'
    },
    {
      id: 'u1',
      shortName: 'Stage 1 · 最小业务闭环',
      name: 'Stage 1 · 最小可用闭环（MVP）：Web 接口、数据库 CRUD 与工程规范',
      problem: '先用标准单模块三层架构打通 HTTP 请求、业务逻辑、MySQL 读写、统一响应与异常日志。'
    },
    {
      id: 'u2',
      shortName: 'Stage 2 · 认证与权限',
      name: 'Stage 2 · 用户认证、多角色权限控制与 Spring 核心机制',
      problem: '解决接口越权访问与身份识别问题，理解 JWT 认证、Spring Security 过滤链及声明式事务边界。'
    },
    {
      id: 'u3',
      shortName: 'Stage 3 · 解耦与读缓存',
      name: 'Stage 3 · 复杂规则解耦与 Redis 读缓存优化',
      problem: '应对多变业务规则导致的代码膨胀，并通过旁路缓存、缓存三防与位图缓解高并发读压力。'
    },
    {
      id: 'u4',
      shortName: 'Stage 4 · 防超卖与并发',
      name: 'Stage 4 · 高并发写交易：库存防超卖、幂等防重与并发内核',
      problem: '解决并发抢购引发的库存超卖与重复下单问题，掌握数据库锁机制、Redis Lua 与 Java 并发模型。'
    },
    {
      id: 'u5',
      shortName: 'Stage 5 · 异步与消息',
      name: 'Stage 5 · 支付回调、消息队列异步解耦与最终一致性',
      problem: '降低核心交易链路耗时，借助本地消息表 Outbox 与幂等消费消除跨库与 MQ 投递丢单风险。'
    },
    {
      id: 'u6',
      shortName: 'Stage 6 · 履约与账本',
      name: 'Stage 6 · 复杂交易履约：金额分摊、状态机、部分退款与资金对账',
      problem: '保障核销、反核销、部分退款及门店清结算场景下的金额精度与账务资金守恒。'
    },
    {
      id: 'u7',
      shortName: 'Stage 7 · 工程化与运维',
      name: 'Stage 7 · 工程化演进：多模块拆分、容器部署、高可用治理与 AI 集成',
      problem: '在代码规模与并发持续增长后，完成多模块解耦、自动化架构约束、容器化交付、限流排障与 AI 扩展。'
    }
  ];

  window.COURSE_CHAPTERS = [
    // ==================== Stage 0：工程概览与开发环境 ====================
    {
      id: 'p00-roadmap',
      stage: 'u0',
      file: 'p00-roadmap-architecture.html',
      num: '01',
      badge: 'Stage 0',
      badgeClass: 'purple',
      title: '后端系统演进路线与工程目录结构',
      desc: '梳理 Java 后端系统如何从单模块三层 CRUD 随业务与流量痛点演进至缓存、防超卖、异步消息、资金账本与多模块分层，并对照常规目录与多模块映射关系。',
      projectTag: '架构总览 · 单模块三层与多模块演进对照',
      keywords: '路线图 演进 开发流程 mvp 三层架构 ddd cola 项目结构 目录'
    },
    {
      id: 'p01b-env',
      stage: 'u0',
      file: 'p01b-env-setup.html',
      num: '02',
      badge: 'Stage 0',
      badgeClass: 'purple',
      title: 'Java 21 开发环境配置与核心工具链原理',
      desc: '说明 JDK/JRE/JVM 编译运行机制、环境变量、Maven 镜像与 Wrapper、Git 基础工作流及 .gitignore 规范，完成本地工具链验证。',
      projectTag: '工具链配置 · JDK 21 / Maven 3.9 / Git / IDEA / Docker',
      keywords: 'jdk21 jvm jre java_home idea sdk mvnw settings.xml 阿里云镜像 gitignore git docker'
    },

    // ==================== Stage 1：最小业务闭环（MVP） ====================
    {
      id: 'p04-first-api',
      stage: 'u1',
      file: 'p04-first-api-traceid.html',
      num: '03',
      badge: 'Stage 1',
      badgeClass: 'purple',
      title: '第一个 Web 接口实现：HTTP/JSON、分层调用、Spring IoC 与断点调试',
      desc: '从 HTTP 报文与基础 Java 语法切入，实现 /ping 与 /info 接口，结合 IDEA 断点调试理解 DispatcherServlet 与构造器注入机制。',
      projectTag: 'HTTP 请求入口 · Controller / Service / DTO / Spring IoC',
      keywords: 'http json url 端口 controller service 构造器注入 autowired spring ioc dispatcherservlet debug 断点'
    },
    {
      id: 'p02-mvp-crud',
      stage: 'u1',
      file: 'p02-mvp-crud-lifecycle.html',
      num: '04',
      badge: 'Stage 1',
      badgeClass: 'purple',
      title: '标准三层架构与 CRUD 完整闭环：数据库建模、MyBatis-Plus 与声明式事务',
      desc: '以活动查询与创建订单为例，演示常规单模块 Spring Boot 项目如何设计表结构、划分 Controller/Service/Mapper 三层、实现增删改查、参数校验与 @Transactional 事务控制。',
      projectTag: '核心业务主流程 · 建表 DDL + 三层 CRUD + 事务边界',
      keywords: 'crud 三层架构 controller service mapper mybatis-plus 建表 ddl 事务 transactional mvp 增删改查 参数校验'
    },
    {
      id: 'p03-types',
      stage: 'u1',
      file: 'p03-common-types.html',
      num: '05',
      badge: 'Stage 1',
      badgeClass: 'purple',
      title: '统一接口响应格式、错误码规范与业务异常体系设计',
      desc: '针对接口返回结构不统一与异常处理散乱的问题，设计泛型 Response<T> 信封、分段错误码枚举、无堆栈业务异常及日志安全清洗工具。',
      projectTag: '前后端契约规范 · Response / ResponseCode / AppException',
      keywords: '统一返回 response 泛型 record 错误码 enum 业务异常 appexception fillinstacktrace logs'
    },
    {
      id: 'p04b-trace-ex',
      stage: 'u1',
      file: 'p04b-traceid-logging-exception.html',
      num: '06',
      badge: 'Stage 1',
      badgeClass: 'purple',
      title: '全局异常处理、TraceId 链路日志与 MockMvc 接口测试',
      desc: '通过 @RestControllerAdvice 统一拦截异常、使用 Filter 与 MDC 贯通单次请求日志、配置 Logback 分级滚动落盘并编写 MockMvc 自动化接口测试。',
      projectTag: '接口健壮性与排障基础 · TraceIdFilter / GlobalExceptionHandler',
      keywords: '全局异常 restcontrolleradvice traceid filter mdc threadlocal logback mockmvc'
    },

    // ==================== Stage 2：认证与权限 ====================
    {
      id: 'p08-auth-jwt',
      stage: 'u2',
      file: 'p08-auth-jwt-security.html',
      num: '07',
      badge: 'Stage 2',
      badgeClass: 'purple',
      title: '用户认证与多角色权限控制：BCrypt、JWT 与 Spring Security 过滤链',
      desc: '针对接口水平与垂直越权风险，实现 BCrypt 口令哈希、HS256 JWT 签发验签、Spring Security 无状态过滤链、默认拒绝（Fail-Closed）策略与可信身份收敛。',
      projectTag: '安全边界 · BCrypt / JWT / SecurityFilterChain / IdentityResolver',
      keywords: '认证 授权 安全 bcrypt jwt spring security 过滤链 rbac 水平越权 垂直越权 denyall fail-closed 401 403'
    },

    // ==================== Stage 3：复杂业务解耦与 Redis 读缓存 ====================
    {
      id: 'p10-m2-trial',
      stage: 'u3',
      file: 'p10-m2-trial-chain-domain.html',
      num: '08',
      badge: 'Stage 3',
      badgeClass: 'purple',
      title: '多条件校验解耦：责任链模式、聚合快照与成本递增短路',
      desc: '针对下单前多维校验逻辑耦合问题，采用集合注入式责任链与单次聚合快照减少网络往返，并按 I/O 成本排序快速短路。',
      projectTag: '复杂校验编排 · 责任链 + 聚合快照 + Sentinel',
      keywords: '责任链 校验解耦 聚合快照 order 成本排序 短路 sentinel 限流 试算'
    },
    {
      id: 'p11-m2-aviator',
      stage: 'u3',
      file: 'p11-m2-discount-aviator-m8.html',
      num: '09',
      badge: 'Stage 3',
      badgeClass: 'purple',
      title: '多变促销规则扩展：模板策略工厂与 Aviator 规则引擎沙箱',
      desc: '通过模板方法、策略模式与 EnumMap 工厂消除分支膨胀，引入 Aviator 表达式沙箱实现动态计价、双向金额护栏与编译缓存治理。',
      projectTag: '规则扩展架构 · 策略工厂 + Aviator 沙箱',
      keywords: '策略模式 模板方法 工厂模式 enummap aviator 规则引擎 沙箱 rce cached 满减 折扣'
    },
    {
      id: 'p12-m2-cache',
      stage: 'u3',
      file: 'p12-m2-cache-three-guards-bitmap.html',
      num: '10',
      badge: 'Stage 3',
      badgeClass: 'purple',
      title: '高并发读优化：Redis 缓存三防、人群位图分片与故障降级',
      desc: '以 Cache-Aside 模式缓解数据库读压力，落地空值占位防穿透、单飞锁防击穿、TTL 抖动防雪崩、24 位高位分片控大 Key 及事务提交后失效缓存。',
      projectTag: '读缓存防护 · 缓存三防 + 位图分片 + 降级回源',
      keywords: 'redis 缓存三防 穿透 击穿 雪崩 单飞锁 bitmap 位图分片 大key 降级 双写一致 aftercommit'
    },

    // ==================== Stage 4：高并发写交易与防超卖 ====================
    {
      id: 'p13-oversell',
      stage: 'u4',
      file: 'p13-concurrency-oversell-idempotency.html',
      num: '11',
      badge: 'Stage 4',
      badgeClass: 'amber',
      title: '高并发写交易：库存防超卖演进、Redis Lua 原子预占与幂等防重',
      desc: '从先查后改竞态超卖出发，系统演进至 MySQL InnoDB 排他行锁 CAS、Redis Lua 原子预占与存在性安全回滚，以及幂等前置校验与唯一约束分流。',
      projectTag: '高并发写保护 · InnoDB CAS / Redis Lua / 唯一约束幂等',
      keywords: '高并发 超卖 cas 行锁 innodb mvcc redis lua 原子预占 幂等 duplicatekeyexception 限购守卫'
    },

    // ==================== Stage 5：支付回调与异步可靠消息 ====================
    {
      id: 'p14-outbox',
      stage: 'u5',
      file: 'p14-payment-mq-outbox.html',
      num: '12',
      badge: 'Stage 5',
      badgeClass: 'amber',
      title: '支付回调、消息队列异步解耦与本地消息表 Outbox 最终一致',
      desc: '解析支付回调验签与孤儿已付单闭环、本地消息表同事务绑定、afterCommit 投递与 60s 发布租约、RabbitMQ Confirm、消费者手动 ACK 幂等及死信队列治理。',
      projectTag: '可靠异步事件 · PayCallback / Outbox / RabbitMQ / DLX',
      keywords: '支付回调 验签 rabbitmq outbox 本地消息表 aftercommit confirm 手动ack 死信队列 dlx 幂等 分布式事务'
    },

    // ==================== Stage 6：履约、部分退款与资金账本 ====================
    {
      id: '08-business',
      stage: 'u6',
      file: '08-commerce-ledger-business.html',
      num: '13',
      badge: 'Stage 6',
      badgeClass: 'rose',
      title: '交易履约与资金账本设计：整数分摊尾差、状态机互斥、反核销与双向对账',
      desc: '解析券包金额分摊算法、核销与退款并发互斥、冷静期反核销校验、不可变红字冲正账本及三方资金守恒日结架构。',
      projectTag: '交易履约与清结算业务建模',
      keywords: '部分退款 尾差 整数分摊 反核销 冷静期 不可变账本 红字冲正 日结 对账 长款 短款 资金守恒'
    },
    {
      id: '08b-v31-dev',
      stage: 'u6',
      file: '08b-v31-dev-walkthrough.html',
      num: '14',
      badge: 'Stage 6',
      badgeClass: 'rose',
      title: '履约、部分退款与清结算工程参考实现：建表、同事务记账与双边对账',
      desc: '结合 7 张架构图解，给出表结构设计、金额分摊、同步记账、反核销校验、六态退款状态机、游标日结与渠道双边对账核心代码参考。',
      projectTag: '履约与清结算核心代码实现',
      keywords: 'v3.1 履约 couponallocator 同步记账 expectedverifyid 退款6态 claim_token 游标出账 双向对账'
    },

    // ==================== Stage 7：工程化与运维治理 ====================
    {
      id: 'p01-scaffold',
      stage: 'u7',
      file: 'p01-m1-scaffold-archunit.html',
      num: '15',
      badge: 'Stage 7',
      badgeClass: 'purple',
      title: '大型工程模块化拆分：Maven 父子工程、BOM 版本管理与依赖冲突排查',
      desc: '说明代码规模扩大后从单模块向多模块分层演进的原因，逐行解析根/子模块 POM 依赖治理、Scope 作用域、依赖冲突排除与 Fat JAR 打包。',
      projectTag: '多模块工程管理与 Maven 构建治理',
      keywords: 'maven 多模块 父子工程 pom bom dependencyManagement scope 冲突 exclusions fat jar ddd cola'
    },
    {
      id: 'p05-archunit',
      stage: 'u7',
      file: 'p05-archunit-guard.html',
      num: '16',
      badge: 'Stage 7',
      badgeClass: 'purple',
      title: '分层规范自动化约束：ArchUnit 依赖守护与现代测试金字塔',
      desc: '通过 ArchUnit 在测试阶段校验包与模块依赖方向，防止分层腐化，并阐述单元测试与 Testcontainers 集成测试的分工。',
      projectTag: '架构防腐蚀与自动化测试策略',
      keywords: 'archunit asm 架构守护 分层约束 测试金字塔 testcontainers h2'
    },
    {
      id: 'p06-docker',
      stage: 'u7',
      file: 'p06-docker-middleware.html',
      num: '17',
      badge: 'Stage 7',
      badgeClass: 'purple',
      title: '中间件容器化编排：Docker Compose 多服务配置、健康检查与网络隔离',
      desc: '以标准 Docker Compose 编排 MySQL、Redis、RabbitMQ、Nacos、XXL-JOB 与 Prometheus，说明端口规划、探活机制与常见问题排查。',
      projectTag: '容器化环境编排与中间件部署',
      keywords: 'docker compose wsl2 端口映射 mysql redis rabbitmq nacos xxl-job prometheus healthy'
    },
    {
      id: 'p02-infra-db',
      stage: 'u7',
      file: 'p07-infra-docker-flyway.html',
      num: '18',
      badge: 'Stage 7',
      badgeClass: 'purple',
      title: '多环境配置治理、Flyway 版本迁移与生产运维治理',
      desc: '规范 dev/prod 多环境配置与密钥外置，调优 HikariCP 连接池参数，使用 Flyway 管理数据库迁移，并涵盖 Linux 排障、限流与 Spring AI 扩展。',
      projectTag: '配置规范 · Flyway 迁移 · 线上治理与扩展',
      keywords: 'application.yml dev prod hikaricp flyway 数据库迁移 schema linux nacos sentinel spring ai'
    }
  ];

  // Optional deep-dive reference appendices (linked from inside collapsible .kb-drawer blocks; not cluttered on homepage/sidebar)
  window.REFERENCE_APPENDICES = [
    { id: '00a-java-base', file: '00a-java-oop-core.html', title: 'Java 核心与现代语法参考' },
    { id: '00b-collections', file: '00b-java-collections-jvm.html', title: 'Java 集合框架底层实现参考' },
    { id: '00h-coa', file: '00h-cs-coa-architecture.html', title: '计算机组成原理参考' },
    { id: '00g-dsa', file: '00g-dsa-leetcode-hot.html', title: '数据结构与高频算法参考' },
    { id: '00e-network', file: '00e-cs-network.html', title: '计算机网络核心原理参考' },
    { id: '00c-web-http', file: '00c-web-http-mvc.html', title: 'Java Web 与 Spring MVC 参考' },
    { id: '02a-mysql-sql', file: '02a-mysql-sql-foundations.html', title: '数据库设计与 MySQL 8 SQL 参考' },
    { id: '00d-mybatis', file: '00d-mybatis-data-access.html', title: 'JDBC、HikariCP 与 MyBatis-Plus 参考' },
    { id: '05-spring', file: '05-spring-security-ddd.html', title: 'Spring Boot 自动装配、事务与 Security 参考' },
    { id: '05b-patterns', file: '05b-design-patterns.html', title: '设计模式与 SOLID 原则参考' },
    { id: '01-redis', file: '01-redis-mastery.html', title: 'Redis 核心原理与高可用架构参考' },
    { id: '10-middleware', file: '10-middleware-nginx-pgvector-aviator.html', title: 'Nginx、Aviator 与 PgVector 参考' },
    { id: '02-mysql', file: '02-mysql-innodb-tx.html', title: 'MySQL 8 与 InnoDB 内核参考' },
    { id: '04-java', file: '04-java-concurrent-jvm.html', title: 'Java 21 并发编程与 JVM 内核参考' },
    { id: '03-rabbitmq', file: '03-rabbitmq-outbox.html', title: 'RabbitMQ、Outbox 与分布式事务参考' },
    { id: '00f-os-linux', file: '00f-cs-os-linux.html', title: '操作系统与 Linux 排障参考' },
    { id: '06-cloud', file: '06-cloud-sentinel-xxljob.html', title: 'Nacos、Sentinel、XXL-JOB 与雪花 ID 参考' },
    { id: '09-eng', file: '09-engineering-docker-vue.html', title: 'Git 协作、Dockerfile 与工程交付参考' },
    { id: '07-ai', file: '07-ai-agent-springai-rag.html', title: 'Spring AI、MCP 与混合 RAG 参考' },
    { id: '11-sysdesign', file: '11-system-design-qa.html', title: '系统设计与项目复盘参考' }
  ];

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
    const curId = document.body.getAttribute('data-chapter');
    const isChapter = !!curId;
    const homeHref = isChapter ? '../index.html' : 'index.html';
    const topbar = document.getElementById('site-topbar');
    const curObj = window.COURSE_CHAPTERS.find(c => c.id === curId);
    const curStageId = curObj ? curObj.stage : 'u0';

    if (topbar) {
      const prefix = isChapter ? '../' : '';
      topbar.className = 'topbar';
      topbar.innerHTML = `
        <a class="brand" href="${homeHref}">
          <span class="brand-logo">J</span>
          <span>Java 后端工程实践手册</span>
        </a>
        <nav class="topbar-nav" aria-label="主导航">
          <a class="topbar-link ${!isChapter ? 'active' : ''}" href="${prefix}index.html">全部目录</a>
        </nav>
        <div class="topbar-actions">
          <button class="btn" id="theme-toggle" type="button" onclick="toggleTheme()">🌙 夜间模式</button>
        </div>
      `;
    }

    const sidebar = document.getElementById('site-sidebar');
    if (sidebar) {
      const stages = window.COURSE_STAGES.filter(s => s.id !== 'all');
      const groupedHtml = stages.map(st => {
        const items = window.COURSE_CHAPTERS.filter(c => c.stage === st.id);
        if (!items.length) return '';
        const isOpen = (curObj && st.id === curStageId) || (!curObj && st.id === 'u0') ? ' open' : '';
        const rows = items.map(ch => {
          const done = localStorage.getItem('study_done_' + ch.id) === '1' ? '✓' : '';
          const active = ch.id === curId ? 'active' : '';
          return `<a class="nav-link ${active}" href="${ch.file}">
            <span style="overflow:hidden;text-overflow:ellipsis;">${ch.num}. ${ch.title.split('：')[0]}</span>
            <span style="font-size:12px;color:var(--success);font-weight:800;flex-shrink:0;">${done}</span>
          </a>`;
        }).join('');
        return `<details class="side-stage"${isOpen}>
          <summary><span>${st.shortName}</span><span class="st-arrow">▶</span></summary>
          ${rows}
        </details>`;
      }).join('');
      sidebar.innerHTML = `<div class="side-title">章节目录（Stage 0 → 7）</div>` + groupedHtml +
        `<div class="sidebar-switch"><a href="../index.html">返回目录首页</a></div>`;
    }

    const footer = document.getElementById('chapter-footer');
    if (footer && curId) {
      const allChapters = window.COURSE_CHAPTERS;
      const idx = allChapters.findIndex(c => c.id === curId);
      if (idx === -1) {
        footer.className = 'article-footer';
        footer.innerHTML = `
          <div><a class="btn" href="javascript:history.back()">← 返回上一阅读页</a></div>
          <a class="btn btn-primary" href="../index.html">返回主线目录</a>
        `;
      } else {
        const prev = idx > 0 ? allChapters[idx - 1] : null;
        const next = idx < allChapters.length - 1 ? allChapters[idx + 1] : null;
        footer.className = 'article-footer';
        footer.innerHTML = `
          <div>${prev ? `<a class="btn" href="${prev.file}">← 上一篇：${prev.num}. ${prev.title.split('：')[0]}</a>` : `<a class="btn" href="../index.html">← 返回目录首页</a>`}</div>
          <button id="mark-done-btn" class="btn btn-primary" type="button" onclick="toggleDone('${curId}')">⬜ 标记本篇已阅</button>
          <div>${next ? `<a class="btn" href="${next.file}">下一篇：${next.num}. ${next.title.split('：')[0]} →</a>` : `<a class="btn" href="../index.html">返回目录首页 →</a>`}</div>
        `;
        renderDoneState(curId);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.qa-card > button.qa-q').forEach(question => {
      const card = question.parentElement;
      const disclosure = document.createElement('details');
      disclosure.className = card.className;
      const summary = document.createElement('summary');
      summary.className = question.className;
      question.querySelector('.qa-icon')?.remove();
      summary.append(...question.childNodes);
      disclosure.append(summary);
      question.remove();
      disclosure.append(...card.childNodes);
      card.replaceWith(disclosure);
    });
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

    function escHtml(s) {
      return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function detectLang(pre, headText) {
      const explicit = pre.getAttribute('data-lang');
      if (explicit) return explicit.toLowerCase();
      const h = (headText || '').toLowerCase();
      if (h.includes('.json') || h.includes('json')) return 'json';
      if (h.includes('.java')) return 'java';
      if (h.includes('pom.xml') || h.includes('.xml')) return 'xml';
      if (h.includes('.yml') || h.includes('.yaml')) return 'yaml';
      if (h.includes('.sql')) return 'sql';
      if (h.includes('powershell') || h.includes('bash') || h.includes('shell') || h.includes('curl')) return 'bash';
      const raw = pre.textContent.trim();
      if (raw.startsWith('{') || raw.startsWith('[')) return 'json';
      if (raw.startsWith('<')) return 'xml';
      if (/^(SELECT|CREATE|UNIQUE|ALTER|--)/i.test(raw)) return 'sql';
      if (/^(package |import |public |@|private )/.test(raw)) return 'java';
      if (/^[a-zA-Z0-9_-]+:\s*(\n|$)/.test(raw)) return 'yaml';
      return 'plain';
    }

    function hlLine(line, lang, state) {
      if (lang === 'java') {
        if (state.inBlock) {
          const endIdx = line.indexOf('*/');
          if (endIdx === -1) return '<span class="hl-cmt">' + escHtml(line) + '</span>';
          state.inBlock = false;
          return '<span class="hl-cmt">' + escHtml(line.slice(0, endIdx + 2)) + '</span>' + hlLine(line.slice(endIdx + 2), lang, state);
        }
        const re = /(\/\*[\s\S]*?\*\/|\/\*.*$|\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b(?:package|import|public|private|protected|class|interface|enum|record|extends|implements|permits|sealed|non-sealed|abstract|static|final|void|return|new|try|catch|finally|throw|throws|if|else|for|while|switch|case|default|yield|instanceof|assert|boolean|int|long|char|byte|double|float|var|this|super|null|true|false|synchronized|volatile|transient)\b|\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?[lLfFdD]?)\b|\b[A-Z][A-Za-z0-9_]*\b)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('/*') && !tok.endsWith('*/')) {
            state.inBlock = true;
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('//') || tok.startsWith('/*')) {
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('"') || tok.startsWith("'")) {
            out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('@')) {
            out += '<span class="hl-ann">' + escHtml(tok) + '</span>';
          } else if (/^(?:0x|\d)/.test(tok)) {
            out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          } else if (/^[A-Z]/.test(tok)) {
            out += '<span class="hl-type">' + escHtml(tok) + '</span>';
          } else {
            out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          }
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'xml') {
        if (state.inXmlBlock) {
          const endIdx = line.indexOf('-->');
          if (endIdx === -1) return '<span class="hl-cmt">' + escHtml(line) + '</span>';
          state.inXmlBlock = false;
          return '<span class="hl-cmt">' + escHtml(line.slice(0, endIdx + 3)) + '</span>' + hlLine(line.slice(endIdx + 3), lang, state);
        }
        const re = /(<!--[\s\S]*?-->|<!--.*$|<\/?[A-Za-z_][\w:.-]*|\/?>|"[^"]*")/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('<!--') && !tok.endsWith('-->')) {
            state.inXmlBlock = true;
            out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          } else if (tok.startsWith('<!--')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('"')) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('<')) out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-tag">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'yaml') {
        let cIdx = -1, inSq = false, inDq = false;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i];
          if (ch === "'" && !inDq) inSq = !inSq;
          else if (ch === '"' && !inSq && line[i - 1] !== '\\') inDq = !inDq;
          else if (ch === '#' && !inSq && !inDq && (i === 0 || /\s/.test(line[i - 1]))) {
            cIdx = i;
            break;
          }
        }
        const mainPart = cIdx >= 0 ? line.slice(0, cIdx) : line;
        const cmtPart = cIdx >= 0 ? '<span class="hl-cmt">' + escHtml(line.slice(cIdx)) + '</span>' : '';
        const km = mainPart.match(/^(\s*-?\s*)([A-Za-z0-9_.-]+)(:)(.*)$/);
        if (km) {
          const vre = /("[^"]*"|'[^']*'|\$\{[^}]+\}|\b(?:true|false|null|\d+)\b)/g;
          let vout = '', vlast = 0, vm;
          while ((vm = vre.exec(km[4])) !== null) {
            vout += escHtml(km[4].slice(vlast, vm.index));
            const t = vm[0];
            if (t.startsWith('"') || t.startsWith("'")) vout += '<span class="hl-str">' + escHtml(t) + '</span>';
            else if (t.startsWith('${')) vout += '<span class="hl-ann">' + escHtml(t) + '</span>';
            else vout += '<span class="hl-num">' + escHtml(t) + '</span>';
            vlast = vre.lastIndex;
          }
          vout += escHtml(km[4].slice(vlast));
          return escHtml(km[1]) + '<span class="hl-key">' + escHtml(km[2]) + '</span>' + escHtml(km[3]) + vout + cmtPart;
        }
        return escHtml(mainPart) + cmtPart;
      }
      if (lang === 'json') {
        const re = /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('"')) {
            const rest = line.slice(re.lastIndex);
            if (/^\s*:/.test(rest)) out += '<span class="hl-key">' + escHtml(tok) + '</span>';
            else out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          } else {
            out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          }
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'sql') {
        const re = /(--.*$|'[^']*'|\b(?:CREATE|TABLE|PRIMARY|KEY|UNIQUE|NOT|NULL|DEFAULT|CURRENT_TIMESTAMP|BIGINT|VARCHAR|DATETIME|INT|DECIMAL|TINYINT|SELECT|FROM|WHERE|INSERT|INTO|UPDATE|SET|DELETE|AND|OR|IN|USE|SHOW|TABLES|INDEX|ENGINE|COMMENT|AUTO_INCREMENT)\b|\b\d+\b)/gi;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('--')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith("'")) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (/^\d+$/.test(tok)) out += '<span class="hl-num">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      if (lang === 'bash') {
        const re = /(#.*$|"[^"]*"|'[^']*'|\$[A-Za-z0-9_:]+|\.\\mvnw\.cmd|\.\/mvnw|\b(?:java|javac|mvn|docker|mysql|curl|git|echo|grep|exec|netstat|findstr|cd|mkdir)\b)/g;
        let out = '', last = 0, m;
        while ((m = re.exec(line)) !== null) {
          out += escHtml(line.slice(last, m.index));
          const tok = m[0];
          if (tok.startsWith('#')) out += '<span class="hl-cmt">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('"') || tok.startsWith("'")) out += '<span class="hl-str">' + escHtml(tok) + '</span>';
          else if (tok.startsWith('$')) out += '<span class="hl-ann">' + escHtml(tok) + '</span>';
          else out += '<span class="hl-kw">' + escHtml(tok) + '</span>';
          last = re.lastIndex;
        }
        return out + escHtml(line.slice(last));
      }
      return escHtml(line);
    }

    function parseHighlightLines(spec) {
      const set = new Set();
      if (!spec) return set;
      spec.split(',').forEach(part => {
        const p = part.trim();
        if (!p) return;
        const m = p.match(/^(\d+)\s*-\s*(\d+)$/);
        if (m) {
          const a = parseInt(m[1], 10), b = parseInt(m[2], 10);
          for (let i = a; i <= b; i++) set.add(i);
        } else if (/^\d+$/.test(p)) {
          set.add(parseInt(p, 10));
        }
      });
      return set;
    }

    function splitHighlightedHtmlByLine(html) {
      const openStack = [];
      const outLines = [];
      let cur = '';
      const tokenRe = /(<span\b[^>]*>|<\/span>|\n)/g;
      let last = 0, m;
      while ((m = tokenRe.exec(html)) !== null) {
        cur += html.slice(last, m.index);
        const tok = m[0];
        if (tok === '\n') {
          for (let i = openStack.length - 1; i >= 0; i--) cur += '</span>';
          outLines.push(cur);
          cur = openStack.join('');
        } else if (tok === '</span>') {
          openStack.pop();
          cur += tok;
        } else {
          openStack.push(tok);
          cur += tok;
        }
        last = tokenRe.lastIndex;
      }
      cur += html.slice(last);
      for (let i = openStack.length - 1; i >= 0; i--) cur += '</span>';
      outLines.push(cur);
      return outLines;
    }

    function stylizeCalloutNums(lineHtml) {
      return lineHtml.replace(/([①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮])/g, '<span class="code-callout">$1</span>');
    }

    function renderAllCodeBlocks() {
      document.querySelectorAll('.code-wrap').forEach(wrap => {
        const btn = wrap.querySelector('.copy-btn');
        const code = wrap.querySelector('pre');
        const head = wrap.querySelector('.code-head');
        const headSpan = head ? head.querySelector('span') : null;
        if (!code) return;
        const raw = code.dataset.rawCode !== undefined
          ? code.dataset.rawCode
          : code.textContent.replace(/\r\n/g, '\n').replace(/\n+$/, '');
        code.dataset.rawCode = raw;
        const lang = detectLang(code, headSpan ? headSpan.textContent : '');
        const hlSet = parseHighlightLines(code.getAttribute('data-hl'));

        if (head && headSpan && !head.querySelector('.lang-badge') && lang !== 'plain') {
          const left = document.createElement('div');
          left.className = 'code-head-left';
          const badge = document.createElement('span');
          badge.className = 'lang-badge';
          badge.textContent = lang.toUpperCase();
          headSpan.parentNode.insertBefore(left, headSpan);
          left.appendChild(badge);
          left.appendChild(headSpan);
        }

        let linesHtml;
        if (window.hljs && lang !== 'plain' && window.hljs.getLanguage(lang)) {
          const hlResult = window.hljs.highlight(raw, { language: lang, ignoreIllegals: true }).value;
          linesHtml = splitHighlightedHtmlByLine(hlResult);
        } else {
          const state = { inBlock: false, inXmlBlock: false };
          linesHtml = raw.split('\n').map(ln => hlLine(ln, lang, state));
        }

        code.innerHTML = linesHtml.map((lnHtml, idx) => {
          const num = idx + 1;
          const hlCls = hlSet.has(num) ? ' is-hl' : '';
          return `<span class="code-line${hlCls}"><span class="line-no">${num}</span><span class="line-code">${stylizeCalloutNums(lnHtml)}</span></span>`;
        }).join('');
        code.classList.add('hl-ready');

        if (head && btn && !head.querySelector('.wrap-btn')) {
          const actions = document.createElement('div');
          actions.className = 'code-head-actions';
          const wrapBtn = document.createElement('button');
          wrapBtn.type = 'button';
          wrapBtn.className = 'wrap-btn';
          wrapBtn.textContent = '单行滚动';
          wrapBtn.title = '切换自动换行 / 单行横向滚动';
          wrapBtn.addEventListener('click', () => {
            const isNoWrap = wrap.classList.toggle('no-wrap');
            wrapBtn.textContent = isNoWrap ? '自动换行' : '单行滚动';
          });
          btn.parentNode.insertBefore(actions, btn);
          actions.appendChild(wrapBtn);
          actions.appendChild(btn);
        }

        if (btn && !btn.dataset.bound) {
          btn.dataset.bound = '1';
          btn.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(code.dataset.rawCode || code.innerText);
              btn.textContent = '已复制 ✓';
              setTimeout(() => (btn.textContent = '复制代码'), 1600);
            } catch {
              btn.textContent = '复制失败';
            }
          });
        }
      });
    }

    renderAllCodeBlocks();

    // Auto-load local Highlight.js if a chapter page didn't include the script tag explicitly
    if (!window.hljs && document.querySelector('.code-wrap')) {
      const s = document.createElement('script');
      const isChapter = !!document.body.getAttribute('data-chapter');
      s.src = (isChapter ? '../' : '') + 'assets/vendor/highlight.min.js';
      s.onload = () => renderAllCodeBlocks();
      document.head.appendChild(s);
    }

    document.querySelectorAll('.checklist-box input[type="checkbox"][data-check-key]').forEach(cb => {
      const key = 'chk_' + cb.getAttribute('data-check-key');
      cb.checked = localStorage.getItem(key) === '1';
      cb.addEventListener('change', () => {
        localStorage.setItem(key, cb.checked ? '1' : '0');
      });
    });
  });
})();
