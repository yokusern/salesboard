import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'

export async function seedTemplates(userId: string) {
  const col = collection(db, 'sb_users', userId, 'templates')
  const templates = [
    {
      name: 'LinkedIn初回DM',
      platform: 'linkedin',
      content: 'はじめまして、小野と申します。大学3年で28個のWebアプリを開発しています。○○様の事業を拝見して、△△の部分でお力になれそうだと思いご連絡しました。LP制作・業務自動化・AI組み込みアプリを学生価格（5万円〜）で制作しています。15分ほどお話しできれば、無料で改善案をお出しします。ポートフォリオ：https://yokoportofolio.vercel.app',
    },
    {
      name: 'X DM',
      platform: 'x',
      content: 'はじめまして、YO-KOです。3ヶ月で28個のWebアプリを作っている大学3年です。○○さんの投稿を拝見して、△△の部分でお力になれそうだと思い連絡しました。よかったら5分だけお話しできませんか？ポートフォリオ → https://yokoportofolio.vercel.app',
    },
    {
      name: 'ココナラ提案文',
      platform: 'coconala',
      content: 'はじめまして、YO-KOと申します。3ヶ月で28個のWebアプリを個人開発しています。ご依頼の内容を拝見しました。○○について、△△のアプローチで対応可能です。最短○日で納品できます。ポートフォリオ：https://yokoportofolio.vercel.app 何かご質問があればお気軽にどうぞ。',
    },
    {
      name: 'ランサーズ提案文',
      platform: 'lancers',
      content: 'はじめまして、YO-KOと申します。3ヶ月で28個のWebアプリを開発している大学3年です。ご依頼の○○について、△△のアプローチで対応できます。技術スタック：Next.js / TypeScript / Firebase / Tailwind CSS。最短○日で納品可能です。ポートフォリオ：https://yokoportofolio.vercel.app',
    },
    {
      name: 'メール営業文',
      platform: 'email',
      content: '○○様 はじめまして。Web開発者の小野陽広（YO-KO）と申します。御社の○○を拝見し、△△の部分でお力になれるのではないかと思いご連絡いたしました。LP制作・業務自動化・AI組み込みアプリを学生価格で制作しております。ポートフォリオ：https://yokoportofolio.vercel.app ご興味がございましたら、15分ほどお時間をいただけますと幸いです。',
    },
  ]
  for (const t of templates) {
    await addDoc(col, { ...t, createdAt: serverTimestamp() })
  }
}
