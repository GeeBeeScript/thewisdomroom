
const mainPageRoutes = {
    mainPage() {
        return '/main'
    },
    aboutUsPage () {
        return '/main/aboutus'
    },
    askAQuestion () {
        return '/main/AskAQuestion'
    },
    questions () {
        return '/main/Questions'
    },
    videos () {
        return '/main/videos'
    },
    viewTeachings () {
        return '/main/ViewTeachings'
    },
    viewTeaching (teachingId: string, slug?: string | null) {
        return `/main/ViewTeachings/${teachingId}${slug ? `/${encodeURIComponent(slug)}` : ""}`
    }
}

const teacherPageRoutes = {
    teacherPage() {
        return '/teacher'
    },
    editPage(teachingId: string) {
        return `/teacher/edit/${teachingId}`
    },
    newQuestionPage() {
        return '/teacher/new-question'
    },
    editQuestionPage(questionId: string) {
        return `/teacher/edit-question/${questionId}`
    },
    newTeachingPage() {
        return '/teacher/new-teaching'
    },
    teacherSecurePage() {
        return '/teacher/secure'
    },
    viewTeachingPage(teachingId: string) {
        return `/teacher/viewTeaching/${teachingId}`
    },
}

export const paths = {
    homePage() {
        return '/'
    },
    main: mainPageRoutes,
    teacher: teacherPageRoutes,
    loginPage () {
        return '/login'
    },
    signupPage () {
        return '/signup'
    }
}
