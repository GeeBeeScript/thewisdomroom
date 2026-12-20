"use server"

import db from "@/lib/db"
import { Prisma } from "@/lib/generated/prisma/client";
import { requireUser } from "@/lib/teacher-session";

interface UserComment {
    userid: string | undefined | null;
    name: string | undefined | null;
    usercomment: string;
    createdAt: string;
}

const MAX_COMMENT_LENGTH = 5000

const cleanComment = (comment: unknown) => {
    if (typeof comment !== "string") throw new Error("Invalid comment")
    const trimmed = comment.trim()
    if (!trimmed || trimmed.length > MAX_COMMENT_LENGTH) throw new Error("Invalid comment")
    return trimmed
}

export const addComment = async(teachingId: string, idToken: string, comment: string) => {
    const user = await requireUser(idToken)
    const usercomment = cleanComment(comment)

    const teaching = await db.teachings.findUnique({
        where: {
            transactionGroupId: teachingId
        }
    })
    if (!teaching) throw new Error("Teaching not found")

    const commentPayload: UserComment = {
        userid: user.uid,
        name: typeof user.name === "string" ? user.name : null,
        usercomment,
        createdAt: new Date().toISOString(),
    }

    const updatedUsersComment = (teaching.usersComments as unknown as UserComment[]) ?? []
    updatedUsersComment.push(commentPayload)

    await db.teachings.update({
        where: {
            transactionGroupId: teachingId
        },
        data: {
            usersComments: updatedUsersComment as unknown as Prisma.InputJsonValue,
        }
    })
    return commentPayload
}

export const updateComment = async(teachingId: string, idToken: string, createdAt: string, comment: string) => {
    const user = await requireUser(idToken)
    const usercomment = cleanComment(comment)

    const teaching = await db.teachings.findUnique({
        where: {
            transactionGroupId: teachingId,
        }
    })
    if (!teaching) throw new Error("Teaching not found")

    const usersComments = (teaching.usersComments as unknown as UserComment[]) ?? []

    const updated = usersComments.map((item: UserComment) => {
        if (item.userid === user.uid && item.createdAt === createdAt) {
            return {...item, usercomment}
        } else {
            return item
        }
    })
    await db.teachings.update({
        where: {
            transactionGroupId: teachingId
        },
        data: {
            usersComments: updated as unknown as Prisma.InputJsonValue
        }
    })
}

export const getComments = async (teachingId: string) => {
    const teaching = await db.teachings.findUnique({
        where: {
            transactionGroupId: teachingId,
        }
    })

    const usercomments = (teaching?.usersComments as unknown as UserComment[]) ?? []
    return usercomments
}

export const deleteComment = async(teachingId: string, idToken: string, createdAt: string) => {
    const user = await requireUser(idToken)

    const teaching = await db.teachings.findUnique({
        where: {
            transactionGroupId: teachingId
        }
    })
    if (!teaching) throw new Error("Teaching not found")

    const usercomments = (teaching.usersComments as unknown as UserComment[]) ?? []

    const updatedComments = usercomments.filter(
        item => !(item.userid === user.uid && item.createdAt === createdAt)
    )

    await db.teachings.update({
        where: {
            transactionGroupId: teachingId
        },
        data: {
            usersComments: updatedComments as unknown as Prisma.InputJsonValue
        }
    })
}
