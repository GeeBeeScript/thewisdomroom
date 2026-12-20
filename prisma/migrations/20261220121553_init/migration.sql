-- CreateTable
CREATE TABLE "Users" (
    "id" TEXT NOT NULL,
    "userProviderId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Teachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "isTranslated" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Teachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Questions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "isTranslated" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FrenchTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FrenchTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FrenchQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FrenchQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpanishTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SpanishTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SpanishQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SpanishQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ArabicTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ArabicTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ArabicQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT,
    "slug" TEXT,
    "englishSlug" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ArabicQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PortugueseTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortugueseTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PortugueseQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortugueseQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GermanTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GermanTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GermanQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GermanQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RussianTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RussianTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RussianQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RussianQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MalayTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MalayTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MalayQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MalayQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SwahiliTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SwahiliTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SwahiliQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SwahiliQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItalianTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ItalianTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItalianQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ItalianQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DutchTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DutchTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DutchQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DutchQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JapaneseTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JapaneseTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JapaneseQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JapaneseQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KoreanTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KoreanTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KoreanQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KoreanQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MandarinTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MandarinTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MandarinQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MandarinQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HindiTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HindiTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HindiQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HindiQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SwedishTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SwedishTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SwedishQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SwedishQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BengaliTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BengaliTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BengaliQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BengaliQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TurkishTeachings" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "usersComments" JSONB DEFAULT '[]',
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TurkishTeachings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TurkishQuestions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT,
    "englishSlug" TEXT,
    "content" TEXT NOT NULL,
    "linkId" TEXT,
    "priority" TEXT,
    "priorityRank" INTEGER,
    "transactionGroupId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TurkishQuestions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeachingsHindi" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "image" TEXT,
    "bannerColour" TEXT,
    "description" TEXT NOT NULL,
    "mainContent" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "teacherId" TEXT,
    "teacherName" TEXT,
    "usersComments" JSONB DEFAULT '[]',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TeachingsHindi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HindiUsers" (
    "id" TEXT NOT NULL,
    "userProviderId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HindiUsers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "Users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Teachings_transactionGroupId_key" ON "Teachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "Questions_transactionGroupId_key" ON "Questions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "FrenchTeachings_transactionGroupId_key" ON "FrenchTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "FrenchQuestions_transactionGroupId_key" ON "FrenchQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SpanishTeachings_transactionGroupId_key" ON "SpanishTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SpanishQuestions_transactionGroupId_key" ON "SpanishQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "ArabicTeachings_transactionGroupId_key" ON "ArabicTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "ArabicQuestions_transactionGroupId_key" ON "ArabicQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "PortugueseTeachings_transactionGroupId_key" ON "PortugueseTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "PortugueseQuestions_transactionGroupId_key" ON "PortugueseQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "GermanTeachings_transactionGroupId_key" ON "GermanTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "GermanQuestions_transactionGroupId_key" ON "GermanQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "RussianTeachings_transactionGroupId_key" ON "RussianTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "RussianQuestions_transactionGroupId_key" ON "RussianQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "MalayTeachings_transactionGroupId_key" ON "MalayTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "MalayQuestions_transactionGroupId_key" ON "MalayQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SwahiliTeachings_transactionGroupId_key" ON "SwahiliTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SwahiliQuestions_transactionGroupId_key" ON "SwahiliQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "ItalianTeachings_transactionGroupId_key" ON "ItalianTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "ItalianQuestions_transactionGroupId_key" ON "ItalianQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "DutchTeachings_transactionGroupId_key" ON "DutchTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "DutchQuestions_transactionGroupId_key" ON "DutchQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "JapaneseTeachings_transactionGroupId_key" ON "JapaneseTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "JapaneseQuestions_transactionGroupId_key" ON "JapaneseQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "KoreanTeachings_transactionGroupId_key" ON "KoreanTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "KoreanQuestions_transactionGroupId_key" ON "KoreanQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "MandarinTeachings_transactionGroupId_key" ON "MandarinTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "MandarinQuestions_transactionGroupId_key" ON "MandarinQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "HindiTeachings_transactionGroupId_key" ON "HindiTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "HindiQuestions_transactionGroupId_key" ON "HindiQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SwedishTeachings_transactionGroupId_key" ON "SwedishTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "SwedishQuestions_transactionGroupId_key" ON "SwedishQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "BengaliTeachings_transactionGroupId_key" ON "BengaliTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "BengaliQuestions_transactionGroupId_key" ON "BengaliQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "TurkishTeachings_transactionGroupId_key" ON "TurkishTeachings"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "TurkishQuestions_transactionGroupId_key" ON "TurkishQuestions"("transactionGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "HindiUsers_email_key" ON "HindiUsers"("email");
