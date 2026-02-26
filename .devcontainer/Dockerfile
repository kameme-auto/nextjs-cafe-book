FROM node:24-bookworm

# 日本語ロケール設定
RUN apt-get update && apt-get install -y locales \
    && sed -i 's/# ja_JP.UTF-8/ja_JP.UTF-8/' /etc/locale.gen \
    && locale-gen \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

ENV LANG=ja_JP.UTF-8
ENV LANGUAGE=ja_JP:ja

# Claude Code CLI・Vercel CLIをインストール
RUN npm install -g @anthropic-ai/claude-code vercel

# 作業ディレクトリ
WORKDIR /workspace
