import { NextRequest, NextResponse } from "next/server";
import { getDatabases, DATABASE_ID, COLLECTIONS, Query, normalise, parseJson } from "@/lib/appwrite";
import { requireAuth, unauthorizedResponse } from "@/lib/auth";

function deserialise(doc: Record<string, unknown>) {
  const stored = parseJson<{
    socialLinks?: unknown;
    footer?: Record<string, unknown>;
  }>(doc.socialLinks as string, {});
  const socialLinks = Array.isArray(stored)
    ? stored
    : Array.isArray(stored.socialLinks)
      ? stored.socialLinks
      : [];

  return {
    ...normalise(doc as Parameters<typeof normalise>[0]),
    socialLinks,
    ...(Array.isArray(stored) ? {} : stored.footer || {}),
  };
}

export async function GET() {
  try {
    const db = getDatabases();
    const result = await db.listDocuments(DATABASE_ID, COLLECTIONS.CONTACT_INFO, [Query.limit(1)]);
    if (result.total === 0) return NextResponse.json({});
    return NextResponse.json(deserialise(result.documents[0] as Record<string, unknown>));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const user = await requireAuth(req);
  if (!user) return unauthorizedResponse();

  try {
    const body = await req.json();
    const db = getDatabases();

    const rest = { ...body };
    delete rest._id;
    delete rest.createdAt;
    delete rest.updatedAt;
    const footer = {
      footerDescription: typeof rest.footerDescription === "string" ? rest.footerDescription : "",
      footerNavigation: Array.isArray(rest.footerNavigation) ? rest.footerNavigation : [],
      footerConnectTitle: typeof rest.footerConnectTitle === "string" ? rest.footerConnectTitle : "Connect",
      footerCopyright: typeof rest.footerCopyright === "string" ? rest.footerCopyright : "",
    };
    delete rest.footerDescription;
    delete rest.footerNavigation;
    delete rest.footerConnectTitle;
    delete rest.footerCopyright;

    const payload = {
      ...rest,
      socialLinks: JSON.stringify({
        socialLinks: Array.isArray(rest.socialLinks) ? rest.socialLinks : [],
        footer,
      }),
    };

    const existing = await db.listDocuments(DATABASE_ID, COLLECTIONS.CONTACT_INFO, [Query.limit(1)]);

    let doc;
    if (existing.total > 0) {
      doc = await db.updateDocument(DATABASE_ID, COLLECTIONS.CONTACT_INFO, existing.documents[0].$id, payload);
    } else {
      doc = await db.createDocument(DATABASE_ID, COLLECTIONS.CONTACT_INFO, "unique()", payload);
    }

    return NextResponse.json(deserialise(doc as Record<string, unknown>));
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
