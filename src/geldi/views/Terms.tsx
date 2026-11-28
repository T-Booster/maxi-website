import LegalPage from "@/geldi/components/LegalPage";
import { bundleSupportEmail, getCopy, merchant, seller, site, type Lang } from "@/geldi/lib/content";
import { bundleSalesOpen } from "@/geldi/lib/bundle-store";

/** Legal notice required for a French seller (LCEN). Rows with no value are left out. */
function sellerRows(lang: Lang) {
  const fr = lang === "fr";
  return [
    { label: fr ? "Éditeur" : "Publisher", value: [seller.legalName, seller.legalForm].filter(Boolean).join(", ") },
    { label: fr ? "Capital social" : "Share capital", value: fr ? seller.shareCapital.replace("€1.00", "1,00 €") : seller.shareCapital },
    { label: fr ? "Siège social" : "Registered office", value: seller.address },
    { label: fr ? "Immatriculation" : "Registration", value: seller.registration },
    { label: fr ? "TVA intracommunautaire" : "VAT", value: seller.vat },
    { label: fr ? "Directeur de la publication" : "Publication director", value: seller.publicationDirector },
    { label: fr ? "Hébergeur" : "Hosting", value: seller.host },
  ].filter((row) => row.value);
}

function SellerNotice({ lang }: { lang: Lang }) {
  if (!seller.legalName) return null;
  const fr = lang === "fr";
  return (
    <>
      <h2 id="seller">{fr ? "Vendeur et mentions légales" : "Seller and legal notice"}</h2>
      <p>
        {fr
          ? `Cette page est éditée par ${seller.legalName} pour le compte de ${site.name}. Les produits sont vendus par ${merchant.legalName}, ${merchant.address}.`
          : `This site is published by ${seller.legalName} on behalf of ${site.name}. Products are sold by ${merchant.legalName}, ${merchant.address}.`}
      </p>
      <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-[auto_1fr]">
        {sellerRows(lang).map((row) => (
          <div key={row.label} className="contents">
            <dt className="font-semibold text-ink">{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <dt className="font-semibold text-ink">Contact</dt>
        <dd>
          <a href={`mailto:${seller.email}`}>{seller.email}</a>
        </dd>
      </dl>
    </>
  );
}

function TermsEn() {
  const t = getCopy("en");
  return (
    <>
      <p>By using this site or purchasing a program you agree to these terms. Please read them before you buy.</p>
      <h2>Digital products</h2>
      <p>
        {t.plan.name} is a digital PDF. Everything sold on this page is sold by {merchant.legalName} ({merchant.address}).
        Payment is processed securely by Stripe, and your download link appears on the order page as soon as the
        payment is confirmed. Prices are shown in US dollars and include all taxes.
      </p>
      <h2>Right to cancel</h2>
      <p>
        If you buy as a consumer in the EU or UK, you normally have 14 days to cancel an online purchase. For digital
        content that right ends once delivery begins, but only if you agree to it. Before checkout you tick a box
        confirming: &ldquo;{t.plan.withdrawalWaiver}&rdquo; So once your download is available, the purchase can&apos;t
        be cancelled or refunded for a change of mind.
      </p>
      <p>
        This never affects your rights if the file is faulty, doesn&apos;t match its description or you were charged in
        error. Email <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a> and we will put it right.
      </p>
      {bundleSalesOpen() && (
        <>
          <h2 id="bundle">{t.bundle.name}</h2>
          <p>
            The bundle is sold by {merchant.legalName} ({merchant.address}). It includes {t.plan.name} as a PDF, delivered
            on the order page, and one year of FunFit Premium in the FunFit app.
          </p>
          <p>
            FunFit Premium unlocks when you sign in to the FunFit app with the email address you paid with, or with the
            unlock button on your order page, and it runs for one year from that day. It is a single payment: it does not
            renew and you will not be charged again. If you also hold an App Store or Google Play subscription, that
            subscription is billed by Apple or Google as usual and you manage it there.
          </p>
          <p>
            Before checkout you tick a box confirming: &ldquo;{t.bundle.withdrawalWaiver}&rdquo; So once both are
            available, the bundle can&apos;t be cancelled or refunded for a change of mind. Your rights for a faulty
            product, a service that doesn&apos;t work or a charge made in error are not affected: email{" "}
            <a href={`mailto:${bundleSupportEmail}`}>{bundleSupportEmail}</a>. A refunded bundle ends the Premium access
            and the plan in the app.
          </p>
        </>
      )}
      <h2>Personal use only</h2>
      <p>
        Your copy is licensed to you for personal use. Sharing, reselling or redistributing the file, your download link
        or any part of the plan is not permitted.
      </p>
      <h2>Age</h2>
      <p>
        To join the waitlist you must be 15 or older, or have a parent or guardian&apos;s consent. If you are under 18, a
        parent or guardian must agree to these terms on your behalf before you buy, and should be involved in your
        training.
      </p>
      <h2>Not medical advice</h2>
      <p>
        Content on this site and in the programs is general fitness information, not medical advice. Check with a doctor
        before starting any new training or nutrition plan, especially if you are under 18, have a medical condition or
        are pregnant. You train at your own risk, and results vary from person to person.
      </p>
      <h2>Partner codes</h2>
      <p>
        Discount codes for YoungLA, Trenzone and FunFit are provided by those brands and subject to their own terms.
        Availability and percentages may change without notice.
      </p>
      <h2>Changes</h2>
      <p>These terms may be updated from time to time. The date at the top shows the latest version.</p>
      <SellerNotice lang="en" />
    </>
  );
}

function TermsFr() {
  const t = getCopy("fr");
  return (
    <>
      <p>
        En utilisant cette page ou en achetant un programme, vous acceptez les présentes conditions générales de vente.
        Merci de les lire avant tout achat.
      </p>
      <h2>Produits numériques</h2>
      <p>
        {t.plan.name} est un PDF numérique. Tout ce qui est vendu sur cette page est vendu par {merchant.legalName} (
        {merchant.address}). Le paiement est traité de manière sécurisée par Stripe, et votre lien de téléchargement
        apparaît sur la page de commande dès que le paiement est confirmé. Les prix sont indiqués en dollars américains
        (USD), toutes taxes comprises.
      </p>
      <h2>Droit de rétractation</h2>
      <p>
        En tant que consommateur dans l&apos;Union européenne, vous disposez normalement de 14 jours pour vous rétracter
        d&apos;un achat en ligne. Pour un contenu numérique fourni sans support matériel, ce droit ne peut plus être exercé
        une fois la fourniture commencée, à condition que vous l&apos;ayez expressément demandé et que vous ayez renoncé à
        votre droit de rétractation (article L221-28 13° du Code de la consommation). Avant le paiement, vous cochez une case
        confirmant : « {t.plan.withdrawalWaiver} » Une fois votre téléchargement disponible, l&apos;achat ne peut donc plus
        être annulé ni remboursé pour un simple changement d&apos;avis.
      </p>
      <p>
        Cela ne change rien à vos droits si le fichier est défectueux, ne correspond pas à sa description ou si vous avez
        été débité par erreur : écrivez à <a href={`mailto:${site.businessEmail}`}>{site.businessEmail}</a> et nous
        réglerons le problème.
      </p>
      {bundleSalesOpen() && (
        <>
          <h2 id="bundle">{t.bundle.name}</h2>
          <p>
            Le pack est vendu par {merchant.legalName} ({merchant.address}). Il comprend {t.plan.name} au format PDF,
            fourni sur la page de commande, et un an de FunFit Premium dans l&apos;app FunFit.
          </p>
          <p>
            FunFit Premium se débloque lorsque vous vous connectez à l&apos;app FunFit avec l&apos;adresse e-mail utilisée
            pour payer, ou avec le bouton de déblocage de votre page de commande, et dure un an à partir de ce jour. Il
            s&apos;agit d&apos;un paiement unique : il ne se renouvelle pas et vous ne serez pas débité à nouveau. Si vous
            avez aussi un abonnement App Store ou Google Play, celui-ci reste facturé par Apple ou Google et se gère chez
            eux.
          </p>
          <p>
            Avant le paiement, vous cochez une case confirmant : « {t.bundle.withdrawalWaiver} » Une fois les deux
            disponibles, le pack ne peut donc plus être annulé ni remboursé pour un simple changement d&apos;avis. Vos droits
            en cas de produit défectueux, de service qui ne fonctionne pas ou de débit par erreur ne sont pas affectés :
            écrivez à <a href={`mailto:${bundleSupportEmail}`}>{bundleSupportEmail}</a>. Un pack remboursé met fin à
            l&apos;accès Premium et au programme dans l&apos;app.
          </p>
        </>
      )}
      <h2>Usage personnel uniquement</h2>
      <p>
        Votre exemplaire vous est concédé pour un usage personnel. Le partage, la revente ou la redistribution du fichier,
        de votre lien de téléchargement ou de toute partie du programme sont interdits.
      </p>
      <h2>Âge</h2>
      <p>
        Pour vous inscrire sur la liste d&apos;attente, vous devez avoir 15 ans ou plus, ou l&apos;accord d&apos;un parent
        ou d&apos;un tuteur. Si vous avez moins de 18 ans, un parent ou un tuteur doit accepter ces conditions en votre nom
        avant tout achat et devrait être impliqué dans votre entraînement.
      </p>
      <h2>Pas un avis médical</h2>
      <p>
        Le contenu de cette page et des programmes constitue une information générale sur le fitness, pas un avis
        médical. Consultez un médecin avant de commencer un nouveau programme d&apos;entraînement ou d&apos;alimentation,
        surtout si vous avez moins de 18 ans, un problème de santé ou si vous êtes enceinte. Vous vous entraînez sous votre
        propre responsabilité, et les résultats varient d&apos;une personne à l&apos;autre.
      </p>
      <h2>Codes partenaires</h2>
      <p>
        Les codes de réduction YoungLA, Trenzone et FunFit sont fournis par ces marques et soumis à leurs propres
        conditions. Leur disponibilité et leurs pourcentages peuvent changer sans préavis.
      </p>
      <h2>Modifications</h2>
      <p>
        Ces conditions peuvent être mises à jour de temps en temps. La date en haut de la page indique la dernière version.
      </p>
      <SellerNotice lang="fr" />
    </>
  );
}

export default function Terms({ lang }: { lang: Lang }) {
  return (
    <LegalPage lang={lang} title={getCopy(lang).legal.termsTitle}>
      {lang === "fr" ? <TermsFr /> : <TermsEn />}
    </LegalPage>
  );
}
