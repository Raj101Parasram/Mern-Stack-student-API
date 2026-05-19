const User = require('../models/User')

const bcrypt = require('bcryptjs')

const jwt = require('jsonwebtoken')

exports.register = async(req,res)=>{

    const hashedPassword = await bcrypt.hash(

        req.body.password,

        10
    )

    const user = await User.create({

        username:req.body.username,

        email:req.body.email,

        password:hashedPassword
    })

    res.status(201).json(user)
}

exports.login = async(req,res)=>{

    const user = await User.findOne({

        email:req.body.email
    })

    if(!user){

        return res.status(400).json({

            message:"User Not Found"
        })
    }

    const validPassword = await bcrypt.compare(

        req.body.password,

        user.password
    )

    if(!validPassword){

        return res.status(400).json({

            message:"Invalid Password"
        })
    }

    const token = jwt.sign(

        {id:user._id},

        process.env.JWT_SECRET,

        {expiresIn:'1d'}
    )

    res.json({

        token
    })
}
