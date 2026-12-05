+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
categories = ["教程"]
tags = ["acme"]

[cover]
image = "https://raw.githubusercontent.com/ffxdpie/blog/main/fx/image-20250525225810163.png"
alt = '{{ replace .File.ContentBaseName "-" " " | title }}'
relative = false
+++