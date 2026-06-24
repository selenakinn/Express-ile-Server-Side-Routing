// posts için gerekli routerları buraya yazın
const router = require('express').Router();

const Posts = require('./posts-model');


// GET ALL POSTS
router.get('/', async (req, res) => {
    try {
        const posts = await Posts.find();
        res.status(200).json(posts);
    } catch (err) {
        res.status(500).json({
            message: 'Gönderiler alınamadı',
        });
    }
});


// GET POST BY ID
router.get('/:id', async (req, res) => {
    try {
        const post = await Posts.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Belirtilen ID'li gönderi bulunamadı",
            });
        }

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({
            message: 'Gönderi bilgisi alınamadı',
        });
    }
});


// CREATE POST
router.post('/', async (req, res) => {
    const { title, contents } = req.body;

    if (!title || !contents) {
        return res.status(400).json({
            message:
                'Lütfen gönderi için bir title ve contents sağlayın',
        });
    }

    try {
        const inserted = await Posts.insert(req.body);

        const newPost = await Posts.findById(inserted.id);

        res.status(201).json(newPost);
    } catch (err) {
        res.status(500).json({
            message:
                'Veritabanına kaydedilirken bir hata oluştu',
        });
    }
});


// UPDATE POST
router.put('/:id', async (req, res) => {
    const { title, contents } = req.body;
    const { id } = req.params;

    try {
        const existingPost = await Posts.findById(id);

        if (!existingPost) {
            return res.status(404).json({
                message: "Belirtilen ID'li gönderi bulunamadı",
            });
        }

        if (!title || !contents) {
            return res.status(400).json({
                message:
                    'Lütfen gönderi için title ve contents sağlayın',
            });
        }

        await Posts.update(id, req.body);

        const updatedPost = await Posts.findById(id);

        res.status(200).json(updatedPost);
    } catch (err) {
        res.status(500).json({
            message: 'Gönderi bilgileri güncellenemedi',
        });
    }
});


// DELETE POST
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Posts.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Belirtilen ID li gönderi bulunamadı",
            });
        }

        await Posts.remove(id);

        res.status(200).json(post);
    } catch (err) {
        res.status(500).json({
            message: 'Gönderi silinemedi',
        });
    }
});


// GET COMMENTS OF POST
router.get('/:id/comments', async (req, res) => {
    const { id } = req.params;

    try {
        const post = await Posts.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Girilen ID'li gönderi bulunamadı.",
            });
        }

        const comments = await Posts.findPostComments(id);

        res.status(200).json(comments);
    } catch (err) {
        res.status(500).json({
            message: 'Yorumlar bilgisi getirilemedi',
        });
    }
});

module.exports = router;