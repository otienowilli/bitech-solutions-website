// Blog Posts Data (WordPress-like content management)
let blogPosts = [
    {
        id: 1,
        title: "The Future of Network Operations: 24/7 NOC Services",
        category: "network",
        author: "BI-Tech Team",
        date: "2026-06-15",
        excerpt: "Discover how modern Network Operations Centers are revolutionizing business infrastructure monitoring and incident response...",
        content: "In today's digital-first world, network uptime is critical. Our 24/7 NOC services provide comprehensive monitoring, proactive alerts, and rapid incident response to ensure your business never misses a beat.",
        image: "https://via.placeholder.com/800x400/667eea/ffffff?text=Network+Operations",
        tags: ["NOC", "Monitoring", "Infrastructure"]
    },
    {
        id: 2,
        title: "Data-Driven Decision Making with Business Intelligence",
        category: "analytics",
        author: "BI-Tech Team",
        date: "2026-06-10",
        excerpt: "Transform raw data into actionable insights with our advanced BI solutions and custom dashboards...",
        content: "Business Intelligence is no longer optional—it's essential. Our BI solutions help organizations visualize data, identify trends, and make informed decisions that drive growth.",
        image: "https://via.placeholder.com/800x400/10b981/ffffff?text=Business+Intelligence",
        tags: ["Analytics", "Dashboard", "KPI"]
    },
    {
        id: 3,
        title: "Agile Software Development: Best Practices for 2026",
        category: "software",
        author: "BI-Tech Team",
        date: "2026-06-05",
        excerpt: "Learn how Agile methodologies are transforming software development and accelerating time-to-market...",
        content: "Agile development has evolved. We implement modern frameworks, CI/CD pipelines, and automated testing to deliver high-quality software faster than ever.",
        image: "https://via.placeholder.com/800x400/f59e0b/ffffff?text=Software+Development",
        tags: ["Agile", "DevOps", "SDLC"]
    },
    {
        id: 4,
        title: "Building a World-Class Customer Support Infrastructure",
        category: "support",
        author: "BI-Tech Team",
        date: "2026-06-01",
        excerpt: "Explore the key components of an effective customer support system including ticketing, SLAs, and automation...",
        content: "Great customer support starts with the right infrastructure. From ticketing systems to knowledge bases, we help you build support operations that delight customers.",
        image: "https://via.placeholder.com/800x400/2563eb/ffffff?text=Customer+Support",
        tags: ["Support", "SLA", "Ticketing"]
    },
    {
        id: 5,
        title: "Monitoring Infrastructure at Scale: Tools and Techniques",
        category: "network",
        author: "BI-Tech Team",
        date: "2026-05-28",
        excerpt: "Deep dive into the tools and best practices for monitoring large-scale IT infrastructure...",
        content: "As organizations grow, monitoring complexity increases. Learn how to implement scalable monitoring solutions that grow with your business.",
        image: "https://via.placeholder.com/800x400/667eea/ffffff?text=Infrastructure+Monitoring",
        tags: ["Monitoring", "Cloud", "Scalability"]
    },
    {
        id: 6,
        title: "Predictive Analytics: Anticipating Business Trends",
        category: "analytics",
        author: "BI-Tech Team",
        date: "2026-05-25",
        excerpt: "Harness the power of predictive analytics to forecast trends and stay ahead of the competition...",
        content: "Predictive analytics uses historical data and machine learning to forecast future trends. Discover how this technology can transform your business strategy.",
        image: "https://via.placeholder.com/800x400/10b981/ffffff?text=Predictive+Analytics",
        tags: ["Analytics", "AI", "Machine Learning"]
    },
    {
        id: 7,
        title: "Microservices Architecture: A Modern Approach",
        category: "software",
        author: "BI-Tech Team",
        date: "2026-05-20",
        excerpt: "Understanding microservices architecture and its benefits for scalable application development...",
        content: "Microservices architecture enables independent deployment, scalability, and technology diversity. Learn how to implement this pattern effectively.",
        image: "https://via.placeholder.com/800x400/f59e0b/ffffff?text=Microservices",
        tags: ["API", "Cloud", "Architecture"]
    },
    {
        id: 8,
        title: "Automating Customer Support with AI Chatbots",
        category: "support",
        author: "BI-Tech Team",
        date: "2026-05-15",
        excerpt: "Discover how AI-powered chatbots can enhance customer support efficiency and satisfaction...",
        content: "AI chatbots handle routine inquiries 24/7, freeing your team to focus on complex issues. Explore the ROI of support automation.",
        image: "https://via.placeholder.com/800x400/2563eb/ffffff?text=AI+Chatbots",
        tags: ["AI", "Automation", "Support"]
    },
    {
        id: 9,
        title: "Network Security in the Age of Remote Work",
        category: "network",
        author: "BI-Tech Team",
        date: "2026-05-10",
        excerpt: "Essential security practices for protecting distributed networks and remote workforces...",
        content: "Remote work has changed network security requirements. Learn how to protect your organization with modern security frameworks and tools.",
        image: "https://via.placeholder.com/800x400/667eea/ffffff?text=Network+Security",
        tags: ["Security", "VPN", "Remote Work"]
    },
    {
        id: 10,
        title: "Real-Time Dashboards: Visualizing Your Business",
        category: "analytics",
        author: "BI-Tech Team",
        date: "2026-05-05",
        excerpt: "Create stunning real-time dashboards that provide instant insights into your business performance...",
        content: "Real-time dashboards transform how teams monitor KPIs and respond to changes. Discover best practices for effective data visualization.",
        image: "https://via.placeholder.com/800x400/10b981/ffffff?text=Real-Time+Dashboards",
        tags: ["Dashboard", "Visualization", "KPI"]
    },
    {
        id: 11,
        title: "DevOps Best Practices for Continuous Deployment",
        category: "software",
        author: "BI-Tech Team",
        date: "2026-04-30",
        excerpt: "Implement DevOps practices that enable rapid, reliable software releases...",
        content: "DevOps bridges development and operations for faster delivery. Learn how to build CI/CD pipelines and automate deployments.",
        image: "https://via.placeholder.com/800x400/f59e0b/ffffff?text=DevOps",
        tags: ["DevOps", "CI/CD", "Automation"]
    },
    {
        id: 12,
        title: "Measuring Customer Satisfaction: Metrics That Matter",
        category: "support",
        author: "BI-Tech Team",
        date: "2026-04-25",
        excerpt: "Key metrics and KPIs for tracking and improving customer support performance...",
        content: "What gets measured gets improved. Learn which customer support metrics truly matter and how to track them effectively.",
        image: "https://via.placeholder.com/800x400/2563eb/ffffff?text=Customer+Metrics",
        tags: ["Metrics", "CSAT", "NPS"]
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('blog.html')) {
        loadBlogPosts();
        loadRecentPosts();
    }
});

function loadBlogPosts(filter = 'all') {
    const container = document.getElementById('blogPosts');
    if (!container) return;

    let posts = filter === 'all' ? blogPosts : blogPosts.filter(p => p.category === filter);
    container.innerHTML = posts.map(post => createBlogPostHTML(post)).join('');


function loadRecentPosts() {
    const container = document.getElementById('recentPosts');
    if (!container) return;

    container.innerHTML = blogPosts.slice(0, 5).map(post => `
        <li>
            <a href="#" onclick="viewPost(${post.id}); return false;">${post.title}</a>
            <span class="post-date">${formatDate(post.date)}</span>
        </li>
    `).join('');
}

function filterByCategory(category) {
    loadBlogPosts(category);
}

function searchPosts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const container = document.getElementById('blogPosts');
    const filtered = blogPosts.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term)
    );

    container.innerHTML = filtered.length ?
        filtered.map(post => createBlogPostHTML(post)).join('') :
        '<p class="no-results">No posts found.</p>';
}

function viewPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    alert(`Viewing: ${post.title}\n\nIn full version, this opens detailed page.`);
}

function subscribeNewsletter(e) {
    e.preventDefault();
    showNotification('Thank you for subscribing!');
    e.target.reset();
}

function formatDate(d) {
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getCategoryName(cat) {
    const names = {
        'network': 'Network Operations',
        'analytics': 'Business Intelligence',
        'software': 'Software Development',
        'support': 'Customer Support'
    };
    return names[cat] || cat;
}

}

function createBlogPostHTML(post) {
    return `
        <article class="blog-post">
            <div class="post-image">
                <img src="${post.image}" alt="${post.title}">
            </div>
            <div class="post-content">
                <div class="post-meta">
                    <span><i class="fas fa-calendar"></i> ${formatDate(post.date)}</span>
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                    <span><i class="fas fa-folder"></i> ${getCategoryName(post.category)}</span>
                </div>
                <h2>${post.title}</h2>
                <p>${post.excerpt}</p>
                <div class="post-footer">
                    <div class="post-tags">
                        ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <a href="#" onclick="viewPost(${post.id}); return false;" class="btn btn-primary">Read More</a>
                </div>
            </div>
        </article>
    `;
}
