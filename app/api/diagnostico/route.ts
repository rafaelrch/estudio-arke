import { NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzprcvWBD4wnqMS-e9F6RYsiEZOfpK0LSYF_phFWaL0tX79_TxC8X4z5nyXSeY6Ocm_Vg/exec";

export async function POST(request: Request) {
  const body = await request.json();

  const payload = {
    contactName: body.contactName ?? "",
    startupName: body.startupName ?? "",
    whatsapp: body.whatsapp ?? "",
    instagram: body.instagram ?? "",
    teamSize: body.teamSize ?? "",
    brandingGoal: body.brandingGoal ?? "",
    mainChallenge: body.mainChallenge ?? "",
    budget: body.budget ?? "",
    decisionAuthority: body.decisionAuthority ?? "",
    extraDetails: body.extraDetails ?? "",
  };

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: "Falha ao enviar o diagnóstico para a planilha.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Diagnóstico enviado com sucesso.",
  });
}
