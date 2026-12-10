# shuren_no_db

<img width="2206" height="1341" alt="image" src="https://github.com/user-attachments/assets/4542b8c0-be04-472d-b8ed-20338a5b8bf2" />

### 既存プロジェクトの「修練」がスーパーベースの無料プランのため同時接続や性能上の問題ができ、
### ログイン機能削除およびデータベースをローカルストレージに変更してもっと軽いアプリにしました。

---

画面遷移図：https://www.figma.com/board/wjZ6thDw200T6OJSB03TLJ/shuren?node-id=0-1&t=fCIzZDnghByjBouv-1

元レポジトリ：https://github.com/mocking-tiger/shuren

## パッチノート

### 1.0 -> 1.1

- 昇級メッセージが毎回表示されるバグフィックス
- テスト用単語読み込むロジック改善
- その他デッドコード削除

### 1.1 -> 1.2

- 昇級テストで勝利した後、以前画面に戻ると又昇級するバグフィックス
- lintエラー解決

## TODO

- [ ] テストの途中で不正解の時、ボタンが赤くなるエフェクトが起こらず、次の単語が一瞬表示されて敗北画面に遷移するバグ
- [ ] ダッシュボードページ初期ローディング時、グレードボックスの背景画像の読み込みが遅い問題
