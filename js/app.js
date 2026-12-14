
const skills = [
    ["C / C++", "Ⓒ"],
    ["Java", "♨"],
    ["JavaScript", "JS"],
    ["PHP", "🐘"],
    [".NET", "⊞"],
    ["React", "⚛"],
    ["MySQL", "▤"],
    ["Blazor", "◉"],
    ["C#", "♯"],
    ["HTML5", "5"],
    ["CSS3", "▰"],
    ["Go Lang", "Go"]
];

const projects = [
    {
        name: "Cash Counter Web Application",
        description: "HTML, CSS, JavaScript",
        icon: "💰",
        link: "https://cash-counting.great-site.net/",
        target: "_blank"
    },
    {
        name: "Real Estate Business Management System",
        description: "HTML, CSS, JavaScript, Bootstrap, jQuery, AJAX, PHP, MySQL",
        icon: "🏠",
        link: "https://nalam.xo.je/"
    },
    {
        name: "Online Food Ordering Website",
        description: "HTML, CSS, JavaScript, Bootstrap, jQuery, AJAX, PHP, MySQL",
        icon: "🍔",
        link: "#contact"
    },
    {
        name: "Stationery Shop Management System",
        description: ".NET, C#, MySQL",
        icon: "🛍️",
        link: "#contact"
    }
];

// React Skills Component
function SkillCards() {
    return React.createElement(
        React.Fragment,
        null,
        ...skills.map(([name, icon]) =>
            React.createElement(
                "div",
                {
                    className: "skill-card",
                    key: name
                },
                React.createElement(
                    "span",
                    { className: "skill-icon" },
                    icon
                ),
                React.createElement(
                    "strong",
                    null,
                    name
                )
            )
        )
    );
}

// React Projects Component
function ProjectCards() {
    return React.createElement(
        React.Fragment,
        null,
        ...projects.map(project =>
            React.createElement(
                "article",
                {
                    className: "project-card",
                    key: project.name
                },
                React.createElement(
                    "div",
                    { className: "project-preview" },
                    React.createElement(
                        "span",
                        { className: "preview-symbol" },
                        project.icon
                    )
                ),
                React.createElement(
                    "div",
                    { className: "project-info" },
                    React.createElement("h3", null, project.name),
                    React.createElement("p", null, project.description),
                    React.createElement(
                        "a",
                        { href: project.link },
                        "View Project →"
                    )
                )
            )
        )
    );
}

// Render React components
ReactDOM.createRoot(
    document.getElementById("skills-root")
).render(
    React.createElement(SkillCards)
);

ReactDOM.createRoot(
    document.getElementById("projects-root")
).render(
    React.createElement(ProjectCards)
);


// jQuery functionality
$(document).ready(function () {

    $("#year").text(new Date().getFullYear());

    // Mobile menu
    $(".menu-toggle").click(function () {
        $(".navbar").toggleClass("open");
    });

    // Navigation links
    $(".navbar a").click(function () {

        $(".navbar a").removeClass("active");

        $(this).addClass("active");

        $(".navbar").removeClass("open");
    });

    // Scroll navigation
    $(window).on("scroll", function () {

        let current = "";

        $("main section").each(function () {

            if (
                $(window).scrollTop() >=
                $(this).offset().top - 150
            ) {
                current = this.id;
            }

        });

        $(".navbar a").removeClass("active");

        $('.navbar a[href="#' + current + '"]')
            .addClass("active");
    });

    // Contact form submission
    $("#contact-form").submit(function (e) {

        e.preventDefault();

        const form = this;

        const status = $(".form-status");

        const button = $(form).find("button");

        button.prop("disabled", true)
              .text("Sending...");

        $.ajax({

            url: "api/contact.php",

            type: "POST",

            data: $(form).serialize(),

            dataType: "json",

            success: function (response) {

                if (response.success) {

                    status.text(
                        "Thank you! Your message has been received."
                    );

                    form.reset();

                } else {

                    status.text(response.message);

                }

            },

            error: function () {

                status.text(
                    "Unable to send your message. Please try again."
                );

            },

            complete: function () {

                button.prop("disabled", false)
                      .text("Send Message →");

            }

        });

    });

});
