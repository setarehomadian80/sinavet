const navigationService = require("../services/navigationService");

const getNavigation = async (req, res) => {

    try {
        const navigation = await navigationService.getNavigation();

        res.status(200).json(navigation);
        
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to fetch navigation"
        });
    }
};

module.exports = { getNavigation };